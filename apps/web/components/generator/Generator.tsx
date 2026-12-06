'use client';

import { type QrContentType, renderSvg } from '@qrevermore/qr';
import { ChevronDown, Palette } from 'lucide-react';
import dynamic from 'next/dynamic';
import { useTranslations } from 'next-intl';
import {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';

import { track } from '@/lib/analytics.ts';
import { errorCorrectionOf, svgOptionsOf } from '@/lib/generator/design.ts';
import { ERROR_FIELD, generate, type GenerateResult } from '@/lib/generator/result.ts';
import {
  contentOf,
  type FormValues,
  generatorReducer,
  INITIAL_STATE,
  isBlank,
} from '@/lib/generator/state.ts';
import { captionOf, subject } from '@/lib/generator/subject.ts';
import { useScanCheck } from '@/lib/generator/useScanCheck.ts';
import { useDebounced } from '@/lib/useDebounced.ts';

import { DownloadBar } from './DownloadBar.tsx';
import { UrlForm } from './forms/UrlForm.tsx';
import { QrPreview } from './QrPreview.tsx';
import { ScanBadge } from './ScanBadge.tsx';
import { TypePicker } from './TypePicker.tsx';

/** Placeholder while a form loads, as tall as the form (measured), so the page doesn't jump. */
const placeholder = (height: string) => {
  const Loading = () => <div className={height} aria-hidden="true" />;
  return Loading;
};

// The link form is on every landing page; the others load when their type is picked.
const TextForm = dynamic(() => import('./forms/TextForm.tsx').then((m) => m.TextForm), {
  loading: placeholder('h-[168px]'),
});
const WifiForm = dynamic(() => import('./forms/WifiForm.tsx').then((m) => m.WifiForm), {
  loading: placeholder('h-[342px]'),
});
const VCardForm = dynamic(() => import('./forms/VCardForm.tsx').then((m) => m.VCardForm), {
  loading: placeholder('h-[1208px] sm:h-[768px]'),
});
const EmailForm = dynamic(() => import('./forms/MessageForms.tsx').then((m) => m.EmailForm), {
  loading: placeholder('h-[296px]'),
});
const SmsForm = dynamic(() => import('./forms/MessageForms.tsx').then((m) => m.SmsForm), {
  loading: placeholder('h-[208px]'),
});
const PhoneForm = dynamic(() => import('./forms/MessageForms.tsx').then((m) => m.PhoneForm), {
  loading: placeholder('h-[72px]'),
});
const WhatsAppForm = dynamic(() => import('./forms/MessageForms.tsx').then((m) => m.WhatsAppForm), {
  loading: placeholder('h-[234px]'),
});
const LocationForm = dynamic(() => import('./forms/PlaceForms.tsx').then((m) => m.LocationForm), {
  loading: placeholder('h-[204px] sm:h-[184px]'),
});
const SocialForm = dynamic(() => import('./forms/BusinessForms.tsx').then((m) => m.SocialForm), {
  loading: placeholder('h-[184px]'),
});
const ReviewForm = dynamic(() => import('./forms/BusinessForms.tsx').then((m) => m.ReviewForm), {
  loading: placeholder('h-[160px]'),
});
const SepaForm = dynamic(() => import('./forms/BusinessForms.tsx').then((m) => m.SepaForm), {
  loading: placeholder('h-[476px]'),
});
const EventForm = dynamic(() => import('./forms/PlaceForms.tsx').then((m) => m.EventForm), {
  loading: placeholder('h-[558px] sm:h-[470px]'),
});

/** Copy, share and link buttons: shown only once the browser's support is known. */
const ShareActions = dynamic(() => import('./ShareActions.tsx').then((m) => m.ShareActions), {
  ssr: false,
});

/** Printable kits: their layouts and PDF writer load with the button, after the page. */
const PrintKit = dynamic(() => import('./PrintKit.tsx'), { ssr: false });

/** Shorter-link tip and simulated field test, loaded after the page. */
const CodeHealth = dynamic(() => import('./CodeHealth.tsx'), { ssr: false });

/** The device's recent codes, read from IndexedDB after the page has loaded. */
const RecentCodes = dynamic(() => import('./RecentCodes.tsx'), { ssr: false });

/** Loaded on first opening: the design options stay out of the landing page's JavaScript. */
const CustomizePanel = dynamic(() => import('./customize/CustomizePanel.tsx'), {
  ssr: false,
  loading: () => <div className="h-40" aria-hidden="true" />,
});

const noSubscribe = () => () => {};

/** The preview follows the typing after this pause, so it doesn't flicker on every key. */
const PREVIEW_DELAY_MS = 150;

/**
 * The QR generator: pick a type, fill the form, the code updates live, download it. Everything
 * happens on the device; analytics only ever see the type and the format.
 */
export function Generator({ initialType = 'url' }: { initialType?: QrContentType }) {
  const t = useTranslations();
  const [state, dispatch] = useReducer(generatorReducer, initialType, (type) => ({
    ...INITIAL_STATE,
    type,
  }));
  const [visited, setVisited] = useState<ReadonlySet<string>>(new Set());

  const describe = (r: GenerateResult) =>
    r.status === 'ready'
      ? t(`generator.preview.label.${r.content.type}`, { value: subject(r.content, r.payload) })
      : t('generator.preview.blank');

  const debounced = useDebounced(state, PREVIEW_DELAY_MS);
  const result: GenerateResult = useMemo(
    () => generate(contentOf(debounced), isBlank(debounced), errorCorrectionOf(debounced.design)),
    [debounced],
  );
  const svgOptions = useMemo(
    () => svgOptionsOf(debounced.design, captionOf(result)),
    [debounced.design, result],
  );
  const scan = useScanCheck(result, debounced.design);
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const customizeRef = useRef<HTMLDetailsElement>(null);
  // Opened before the page was interactive: the toggle event was missed, catch up.
  useEffect(() => {
    if (customizeRef.current?.open) setCustomizeOpen(true);
  }, []);
  const label = describe(result);
  // Recreated on every render, so a click always sees what is typed right now.
  const latest = () => {
    const fresh = generate(contentOf(state), isBlank(state), errorCorrectionOf(state.design));
    return { result: fresh, label: describe(fresh), design: state.design };
  };

  const errorFor = useCallback(
    (field: string) =>
      result.status === 'error' && ERROR_FIELD[result.code] === field && visited.has(field)
        ? t(`generator.errors.${result.code}`)
        : undefined,
    [result, visited, t],
  );
  const onBlurField = useCallback(
    (field: string) =>
      setVisited((fields) => (fields.has(field) ? fields : new Set(fields).add(field))),
    [],
  );

  function selectType(type: QrContentType) {
    dispatch({ kind: 'type', type });
    track({ name: 'qr_type_selected', props: { type } });
  }

  function update<T extends QrContentType>(type: T) {
    return (patch: Partial<FormValues<T>>) =>
      dispatch({ kind: 'update', type, patch } as Parameters<typeof dispatch>[0]);
  }

  const formProps = { onBlurField, errorFor };
  // False in the static HTML, true once React runs: tests and styles can wait for it.
  const interactive = useSyncExternalStore(
    noSubscribe,
    () => true,
    () => false,
  );

  // A design link (#d=…) opens the generator on that design, then leaves a clean address.
  useEffect(() => {
    if (!window.location.hash.startsWith('#d=')) return;
    void import('@/lib/generator/link.ts').then(({ decodeDesign }) => {
      const shared = decodeDesign(window.location.hash);
      if (shared) dispatch({ kind: 'restore', state: shared });
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    });
  }, []);

  const [historyVersion, setHistoryVersion] = useState(0);
  const latestWithSave = () => {
    const current = latest();
    return {
      ...current,
      saved: () => {
        const ready = current.result;
        if (ready.status !== 'ready') return;
        const options = { ...svgOptionsOf(current.design, captionOf(ready)), size: 96 };
        const thumbnail = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(renderSvg(ready.matrix, options))}`;
        void import('@/lib/generator/history.ts')
          .then(({ addRecent }) =>
            addRecent({
              type: ready.content.type,
              label: current.label,
              payload: ready.payload,
              thumbnail,
              state,
            }),
          )
          .then(() => setHistoryVersion((version) => version + 1));
      },
    };
  };
  const link = async () => {
    const { encodeDesign } = await import('@/lib/generator/link.ts');
    return `${window.location.origin}${window.location.pathname}${encodeDesign(state)}`;
  };

  const health = (
    <CodeHealth
      result={result}
      design={debounced.design}
      url={state.type === 'url' ? state.url.url : null}
      onUrl={(url) => dispatch({ kind: 'update', type: 'url', patch: { url } })}
    />
  );

  return (
    <>
      <section
        data-generator
        data-interactive={interactive || undefined}
        aria-label={t('generator.label')}
        className="grid w-full grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start lg:gap-10 lg:pb-0"
      >
        <div className="flex min-w-0 flex-col gap-6">
          <TypePicker value={state.type} onChange={selectType} />
          {state.type === 'url' && (
            <UrlForm values={state.url} onChange={update('url')} {...formProps} />
          )}
          {state.type === 'text' && (
            <TextForm values={state.text} onChange={update('text')} {...formProps} />
          )}
          {state.type === 'wifi' && (
            <WifiForm values={state.wifi} onChange={update('wifi')} {...formProps} />
          )}
          {state.type === 'vcard' && (
            <VCardForm values={state.vcard} onChange={update('vcard')} {...formProps} />
          )}
          {state.type === 'email' && (
            <EmailForm values={state.email} onChange={update('email')} {...formProps} />
          )}
          {state.type === 'sms' && (
            <SmsForm values={state.sms} onChange={update('sms')} {...formProps} />
          )}
          {state.type === 'phone' && (
            <PhoneForm values={state.phone} onChange={update('phone')} {...formProps} />
          )}
          {state.type === 'whatsapp' && (
            <WhatsAppForm values={state.whatsapp} onChange={update('whatsapp')} {...formProps} />
          )}
          {state.type === 'location' && (
            <LocationForm values={state.location} onChange={update('location')} {...formProps} />
          )}
          {state.type === 'event' && (
            <EventForm values={state.event} onChange={update('event')} {...formProps} />
          )}
          {state.type === 'social' && (
            <SocialForm values={state.social} onChange={update('social')} {...formProps} />
          )}
          {state.type === 'review' && (
            <ReviewForm values={state.review} onChange={update('review')} {...formProps} />
          )}
          {state.type === 'sepa' && (
            <SepaForm values={state.sepa} onChange={update('sepa')} {...formProps} />
          )}
          <details
            ref={customizeRef}
            className="group rounded-(--radius-card) border border-zinc-200 p-4 dark:border-zinc-800"
            onToggle={(event) => setCustomizeOpen(event.currentTarget.open)}
          >
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-3 rounded-(--radius-input) font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
              <Palette className="size-5 text-accent dark:text-accent-on-dark" aria-hidden="true" />
              {t('generator.customize.title')}
              <ChevronDown
                className="ms-auto size-5 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </summary>
            {customizeOpen && (
              <CustomizePanel
                design={state.design}
                type={state.type}
                onChange={(patch) => dispatch({ kind: 'design', patch })}
                onPreset={(id) => dispatch({ kind: 'preset', id })}
                autoCaption={captionOf(result)}
              />
            )}
          </details>
        </div>
        <div className="sticky top-0 z-10 order-first -mx-4 border-b border-zinc-200 bg-white px-4 py-3 lg:top-6 lg:order-none lg:mx-0 lg:border-0 lg:bg-transparent lg:p-0 dark:border-zinc-800 dark:bg-zinc-950 lg:dark:bg-transparent">
          <QrPreview result={result} label={label} options={svgOptions} />
          <div className="mt-3">
            <ScanBadge scan={scan} onFix={(patch) => dispatch({ kind: 'design', patch })} />
          </div>
          <div className="mt-5 hidden flex-col gap-3 lg:flex">
            {health}
            <DownloadBar result={result} latest={latestWithSave} />
            <ShareActions result={result} latest={latest} link={link} />
            <div className="flex justify-center">
              <PrintKit result={result} state={debounced} />
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center gap-1 lg:hidden">
          <ShareActions result={result} latest={latest} link={link} />
          <PrintKit result={result} state={debounced} />
          <div className="w-full">{health}</div>
        </div>
        {/* Mobile: the download bar sticks to the bottom while the generator is on screen, and
          stops at its end so it never covers the content below. */}
        <div className="sticky bottom-0 z-20 -mx-4 border-t border-zinc-200 bg-white/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden dark:border-zinc-800 dark:bg-zinc-950/95">
          <DownloadBar result={result} latest={latestWithSave} />
        </div>
      </section>
      <RecentCodes
        version={historyVersion}
        onRestore={(restored) => dispatch({ kind: 'restore', state: restored })}
      />
    </>
  );
}
