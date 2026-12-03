'use client';

import type { QrContent, QrContentType } from '@qrevermore/qr';
import { ChevronDown, Palette } from 'lucide-react';
import dynamic from 'next/dynamic';
import { useTranslations } from 'next-intl';
import { useCallback, useMemo, useReducer, useState } from 'react';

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
import { useScanCheck } from '@/lib/generator/useScanCheck.ts';
import { useDebounced } from '@/lib/useDebounced.ts';

import { DownloadBar } from './DownloadBar.tsx';
import { EmailForm, PhoneForm, SmsForm, WhatsAppForm } from './forms/MessageForms.tsx';
import { EventForm, LocationForm } from './forms/PlaceForms.tsx';
import { TextForm } from './forms/TextForm.tsx';
import { UrlForm } from './forms/UrlForm.tsx';
import { VCardForm } from './forms/VCardForm.tsx';
import { WifiForm } from './forms/WifiForm.tsx';
import { QrPreview } from './QrPreview.tsx';
import { ScanBadge } from './ScanBadge.tsx';
import { TypePicker } from './TypePicker.tsx';

/** Loaded on first opening: the design options stay out of the landing page's JavaScript. */
const CustomizePanel = dynamic(() => import('./customize/CustomizePanel.tsx'), {
  ssr: false,
  loading: () => <div className="h-40" aria-hidden="true" />,
});

/** The preview follows the typing after this pause, so it doesn't flicker on every key. */
const PREVIEW_DELAY_MS = 150;

/** Short, human description of what a code holds, for its text alternative. */
function subject(content: QrContent, payload: string): string {
  switch (content.type) {
    case 'url':
      return payload;
    case 'text':
      return payload.length > 80 ? `${payload.slice(0, 80)}…` : payload;
    case 'wifi':
      return content.ssid;
    case 'vcard':
      return (
        [content.firstName, content.lastName]
          .map((s) => s?.trim())
          .filter(Boolean)
          .join(' ') ||
        (content.organization?.trim() ?? '')
      );
    case 'email':
      return content.to.trim();
    case 'sms':
    case 'phone':
    case 'whatsapp':
      return content.number.trim();
    case 'location':
      return content.query.trim();
    case 'event':
      return content.title.trim();
  }
}

/**
 * The QR generator: pick a type, fill the form, the code updates live, download it. Everything
 * happens on the device; analytics only ever see the type and the format.
 */
export function Generator() {
  const t = useTranslations();
  const [state, dispatch] = useReducer(generatorReducer, INITIAL_STATE);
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
  const svgOptions = useMemo(() => svgOptionsOf(debounced.design), [debounced.design]);
  const scan = useScanCheck(result, debounced.design);
  const [customizeOpen, setCustomizeOpen] = useState(false);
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

  return (
    <section
      data-generator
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
        <details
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
            />
          )}
        </details>
      </div>
      <div className="sticky top-0 z-10 order-first -mx-4 border-b border-zinc-200 bg-white px-4 py-3 lg:top-6 lg:order-none lg:mx-0 lg:border-0 lg:bg-transparent lg:p-0 dark:border-zinc-800 dark:bg-zinc-950 lg:dark:bg-transparent">
        <QrPreview result={result} label={label} options={svgOptions} />
        <div className="mt-3">
          <ScanBadge scan={scan} onFix={(patch) => dispatch({ kind: 'design', patch })} />
        </div>
        <div className="mt-5 hidden lg:block">
          <DownloadBar result={result} latest={latest} />
        </div>
      </div>
      {/* Mobile: the download bar sticks to the bottom while the generator is on screen, and
          stops at its end so it never covers the content below. */}
      <div className="sticky bottom-0 z-20 -mx-4 border-t border-zinc-200 bg-white/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden dark:border-zinc-800 dark:bg-zinc-950/95">
        <DownloadBar result={result} latest={latest} />
      </div>
    </section>
  );
}
