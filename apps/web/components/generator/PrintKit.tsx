import { sceneToSvg } from '@qrevermore/qr';
import {
  KIT_PAGES,
  type Kit,
  mmToPt,
  printGuide,
  SHEET_SIZES,
  type SheetSize,
} from '@qrevermore/qr/kits';
import { AlertTriangle, Download, Printer, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useId, useMemo, useRef, useState } from 'react';

import { track } from '@/lib/analytics.ts';
import { saveFile } from '@/lib/generator/download.ts';
import { kitCodeWidth, kitScene, kitsFor, type KitSettings } from '@/lib/generator/kit.ts';
import type { GenerateResult } from '@/lib/generator/result.ts';
import type { GeneratorState } from '@/lib/generator/state.ts';
import { captionOf } from '@/lib/generator/subject.ts';

import { Field, inputClass, TextField } from './forms/Field.tsx';
import { ChoiceGroup } from './customize/ChoiceGroup.tsx';

interface PrintKitProps {
  /** The code shown in the preview. */
  result: GenerateResult;
  state: GeneratorState;
}

/**
 * "Print kit" button and its dialog: the current code laid out on a Wi-Fi card, a table tent, a
 * business card or an A4 sheet, previewed and downloaded as a vector PDF made on the device.
 */
export default function PrintKit({ result, state }: PrintKitProps) {
  const t = useTranslations();
  const dialog = useRef<HTMLDialogElement>(null);
  // The kit button is on the page twice (desktop and phone layouts): ids must stay unique.
  const uid = useId();
  const kits = kitsFor(state.type);
  const [settings, setSettings] = useState<KitSettings>(() => ({
    kit: kits[0] as Kit,
    headline: state.design.frame?.text || t('generator.print.defaultHeadline'),
    subline: '',
    showPassword: true,
    sheetSize: 40,
  }));
  const [status, setStatus] = useState<'idle' | 'busy' | 'error'>('idle');
  // The type changed while the dialog was closed: fall back to a kit it offers.
  const kit = kits.includes(settings.kit) ? settings.kit : (kits[0] as Kit);
  const current = { ...settings, kit };
  const ready = result.status === 'ready';

  const scenes = useMemo(
    () =>
      result.status === 'ready'
        ? kitScene(state, result.matrix, captionOf(result), current, {
            wifiTitle: t('generator.print.wifiTitle'),
            wifiSubtitle: t('generator.print.wifiSubtitle'),
            network: t('generator.print.network'),
            password: t('generator.print.password'),
          })
        : null,
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `current` is rebuilt from these
    [result, state, kit, settings, t],
  );
  const preview = scenes
    ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(sceneToSvg(scenes.page))}`
    : null;
  const width = scenes ? kitCodeWidth(scenes.code, current) : 0;
  const guide = scenes ? printGuide(width, scenes.code.width) : null;

  async function download() {
    if (!scenes) return;
    setStatus('busy');
    try {
      const { renderScenePdf } = await import('@qrevermore/qr/print');
      const bytes = await renderScenePdf(
        scenes.page,
        mmToPt(KIT_PAGES[kit].width),
        t(`generator.print.kits.${kit}`),
      );
      saveFile(new Blob([bytes as BlobPart], { type: 'application/pdf' }), `qrevermore-${kit}.pdf`);
      setStatus('idle');
      track({ name: 'kit_downloaded', props: { kit, type: state.type } });
    } catch {
      setStatus('error');
    }
  }

  const set = (patch: Partial<KitSettings>) => setSettings((s) => ({ ...s, ...patch }));

  return (
    <>
      <button
        type="button"
        disabled={!ready}
        onClick={() => dialog.current?.showModal()}
        className="inline-flex min-h-11 items-center gap-2 rounded-(--radius-input) px-3 text-sm font-medium text-zinc-700 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 dark:text-zinc-300 dark:hover:bg-zinc-800"
      >
        <Printer className="size-4" aria-hidden="true" />
        {t('generator.print.open')}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={`${uid}-title`}
        className="m-auto max-h-[92dvh] w-[min(56rem,calc(100vw-1.5rem))] overflow-y-auto rounded-(--radius-card) bg-white p-0 text-zinc-900 shadow-xl backdrop:bg-zinc-950/60 dark:bg-zinc-900 dark:text-zinc-100"
      >
        <div className="flex items-center gap-3 border-b border-zinc-200 p-4 dark:border-zinc-800">
          <h2 id={`${uid}-title`} className="text-lg font-semibold">
            {t('generator.print.title')}
          </h2>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label={t('generator.print.close')}
            className="ms-auto inline-flex size-11 items-center justify-center rounded-full hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-accent dark:hover:bg-zinc-800"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <div className="grid gap-6 p-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <div className="flex min-w-0 flex-col gap-5">
            <ChoiceGroup<Kit>
              legend={t('generator.print.kit')}
              name={`${uid}-kit`}
              value={kit}
              onChange={(value) => set({ kit: value })}
              options={kits.map((value) => ({
                value,
                label: t(`generator.print.kits.${value}`),
              }))}
            />
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {t(`generator.print.about.${kit}`)}
            </p>
            {kit === 'table-tent' && (
              <>
                <TextField
                  label={t('generator.print.headline')}
                  value={settings.headline}
                  onValue={(headline) => set({ headline })}
                  maxLength={40}
                />
                <TextField
                  label={t('generator.print.subline')}
                  value={settings.subline}
                  onValue={(subline) => set({ subline })}
                  maxLength={60}
                />
              </>
            )}
            {kit === 'wifi-card' && state.wifi.security !== 'nopass' && (
              <label className="inline-flex min-h-11 cursor-pointer items-center gap-3 self-start text-sm font-medium">
                <input
                  type="checkbox"
                  checked={settings.showPassword}
                  onChange={(event) => set({ showPassword: event.target.checked })}
                  className="size-5 accent-accent"
                />
                {t('generator.print.showPassword')}
              </label>
            )}
            {kit === 'sheet' && (
              <Field label={t('generator.print.sheetSize')}>
                {({ id }) => (
                  <select
                    id={id}
                    value={settings.sheetSize}
                    onChange={(event) =>
                      set({ sheetSize: Number(event.target.value) as SheetSize })
                    }
                    className={inputClass}
                  >
                    {SHEET_SIZES.map((size) => (
                      <option key={size} value={size}>
                        {t('generator.print.sheetSizeValue', { cm: size / 10 })}
                      </option>
                    ))}
                  </select>
                )}
              </Field>
            )}
            {guide && (
              <div
                data-testid="print-guide"
                className="flex flex-col gap-1 rounded-(--radius-input) bg-zinc-50 p-3 text-sm dark:bg-zinc-800/60"
              >
                <p className="font-semibold">{t('generator.print.guideTitle')}</p>
                <p>
                  {t('generator.print.guide', {
                    cm: Math.round(width) / 10,
                    meters: guide.distanceM,
                    pixels: guide.pixels300,
                  })}
                </p>
                {guide.tooSmall && (
                  <p className="flex items-start gap-2 font-medium text-amber-900 dark:text-amber-200">
                    <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    {t('generator.print.tooSmall', { mm: guide.moduleMm })}
                  </p>
                )}
              </div>
            )}
            <button
              type="button"
              onClick={() => void download()}
              disabled={!scenes || status === 'busy'}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-(--radius-input) bg-accent px-4 font-semibold text-white shadow-sm hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Download className="size-5" aria-hidden="true" />
              {t('generator.print.download')}
            </button>
            <p aria-live="polite" className="text-center text-xs text-zinc-600 dark:text-zinc-400">
              {status === 'error' ? (
                <span className="font-medium text-red-700 dark:text-red-300">
                  {t('generator.print.error')}
                </span>
              ) : (
                t('generator.print.local')
              )}
            </p>
          </div>
          <div className="flex min-w-0 items-start justify-center rounded-(--radius-input) bg-zinc-100 p-4 dark:bg-zinc-800">
            {preview && (
              // eslint-disable-next-line @next/next/no-img-element -- a generated data URL
              <img
                src={preview}
                alt={t('generator.print.preview', { kit: t(`generator.print.kits.${kit}`) })}
                data-testid="kit-preview"
                className="max-h-[70dvh] w-auto max-w-full bg-white shadow-md"
              />
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
