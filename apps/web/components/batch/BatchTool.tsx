'use client';

import {
  encodeMatrix,
  PNG_SIZES,
  type PngSize,
  PRESETS,
  renderSvg,
  svgToPng,
} from '@qrevermore/qr';
import { AlertTriangle, FileUp, Loader2, PackageOpen } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { type DragEvent, useId, useMemo, useState, useSyncExternalStore } from 'react';

import { track } from '@/lib/analytics.ts';
import { MAX_ROWS, planBatch } from '@/lib/batch/batch.ts';
import { zip, type ZipEntry } from '@/lib/batch/zip.ts';
import {
  applyPreset,
  DEFAULT_DESIGN,
  type Design,
  errorCorrectionOf,
  svgOptionsOf,
} from '@/lib/generator/design.ts';
import { saveFile } from '@/lib/generator/download.ts';
import { loadStyles } from '@/lib/generator/styles.ts';
import { captionOf } from '@/lib/generator/subject.ts';

import { ChoiceGroup } from '../generator/customize/ChoiceGroup.tsx';
import { Field, inputClass } from '../generator/forms/Field.tsx';

type Format = 'png' | 'svg' | 'pdf';

const EXAMPLE = `name,url,caption
Table 1,https://qrevermore.com/?table=1,Table 1
Table 2,https://qrevermore.com/?table=2,Table 2
Table 3,https://qrevermore.com/?table=3,Table 3`;

/** Files bigger than this are not plain lists of links. */
const MAX_FILE_BYTES = 2_000_000;

const buttonClass =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-(--radius-input) px-4 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50';
const secondaryClass = `${buttonClass} border border-zinc-300 bg-white hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800`;

const noSubscribe = () => () => {};

/** Lets the page breathe between codes, so the progress shows and the tab stays responsive. */
const pause = () => new Promise((resolve) => setTimeout(resolve, 0));

/**
 * Many codes at once: a CSV or a list, one code per row, all in the same style, downloaded as a
 * ZIP of PNG, SVG or PDF files. Everything is made on the device.
 */
export function BatchTool() {
  const t = useTranslations();
  const id = useId();
  const [text, setText] = useState('');
  const [style, setStyle] = useState<string>(PRESETS[0]?.id ?? 'soft');
  const [format, setFormat] = useState<Format>('png');
  const [pngSize, setPngSize] = useState<PngSize>(1024);
  const [caption, setCaption] = useState(false);
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  // Saved styles live in this browser: read them once the page runs there.
  const saved = useSyncExternalStore(noSubscribe, loadStylesOnce, () => EMPTY);

  const plan = useMemo(() => planBatch(text), [text]);
  const ready = useMemo(() => plan.rows.filter((row) => row.result.status === 'ready'), [plan]);
  const errors = plan.rows.filter((row) => row.result.status === 'error');

  const design: Design = useMemo(() => {
    const own = saved.find((s) => s.id === style);
    if (own) return own.design;
    return applyPreset(DEFAULT_DESIGN, style);
  }, [saved, style]);

  const previews = useMemo(
    () =>
      ready.slice(0, 8).map((row) => {
        if (row.result.status !== 'ready') return null;
        const options = svgOptionsOf(
          caption ? design : { ...design, caption: null },
          row.caption || captionOf(row.result),
        );
        const matrix = encodeMatrix(row.result.payload, {
          errorCorrection: errorCorrectionOf(design),
        });
        return {
          name: row.name,
          src: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(renderSvg(matrix, { ...options, size: 96 }))}`,
        };
      }),
    [ready, design, caption],
  );

  async function readFile(file: File | undefined) {
    if (!file) return;
    if (file.size > MAX_FILE_BYTES) {
      setFileError(t('batch.tool.fileTooBig'));
      return;
    }
    setFileError(null);
    setText(await file.text());
  }

  function onDrop(event: DragEvent) {
    event.preventDefault();
    void readFile(event.dataTransfer.files[0]);
  }

  async function download() {
    const rows = ready;
    if (!rows.length) return;
    setProgress({ done: 0, total: rows.length });
    const look: Design = caption
      ? { ...design, caption: design.caption ?? { text: '' } }
      : { ...design, caption: null };
    const print = format === 'pdf' ? await import('@qrevermore/qr/print') : null;
    const encoder = new TextEncoder();
    const entries: ZipEntry[] = [];
    try {
      for (const [index, row] of rows.entries()) {
        if (row.result.status !== 'ready') continue;
        const matrix = encodeMatrix(row.result.payload, {
          errorCorrection: errorCorrectionOf(look),
        });
        const options = {
          ...svgOptionsOf(look, row.caption || captionOf(row.result)),
          label: row.caption || captionOf(row.result),
        };
        let data: Uint8Array;
        if (format === 'svg') {
          data = encoder.encode(renderSvg(matrix, options));
        } else if (print) {
          data = await print.renderPdf(matrix, options);
        } else {
          const blob = await svgToPng(renderSvg(matrix, { ...options, size: pngSize }), pngSize);
          data = new Uint8Array(await blob.arrayBuffer());
        }
        entries.push({ name: `${row.name}.${format}`, data });
        if (index % 5 === 4) {
          setProgress({ done: index + 1, total: rows.length });
          await pause();
        }
      }
      saveFile(
        new Blob([zip(entries) as BlobPart], { type: 'application/zip' }),
        `qrevermore-batch-${entries.length}.zip`,
      );
      track({ name: 'batch_downloaded', props: { count: entries.length, format } });
    } finally {
      setProgress(null);
    }
  }

  const busy = progress !== null;

  return (
    <section
      aria-label={t('batch.tool.label')}
      className="flex w-full max-w-3xl flex-col gap-6 rounded-(--radius-card) border border-zinc-200 p-4 sm:p-6 dark:border-zinc-800"
    >
      <div className="flex flex-col gap-2" onDragOver={(e) => e.preventDefault()} onDrop={onDrop}>
        <label htmlFor={`${id}-list`} className="text-sm font-medium">
          {t('batch.tool.list')}
        </label>
        <textarea
          id={`${id}-list`}
          aria-describedby={`${id}-hint`}
          value={text}
          onChange={(event) => setText(event.target.value)}
          rows={8}
          spellCheck={false}
          placeholder={EXAMPLE}
          className={`${inputClass} font-mono text-sm`}
        />
        <p id={`${id}-hint`} className="text-sm text-zinc-600 dark:text-zinc-400">
          {t('batch.tool.hint', { max: MAX_ROWS })}
        </p>
        <div className="flex flex-wrap gap-2">
          <label
            className={`${secondaryClass} cursor-pointer focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent`}
          >
            <FileUp className="size-5" aria-hidden="true" />
            {t('batch.tool.file')}
            <input
              type="file"
              accept=".csv,.txt,.tsv,text/csv,text/plain"
              className="sr-only"
              onChange={(event) => void readFile(event.target.files?.[0])}
            />
          </label>
          <button type="button" className={secondaryClass} onClick={() => setText(EXAMPLE)}>
            {t('batch.tool.example')}
          </button>
        </div>
        {fileError && (
          <p role="alert" className="text-sm font-medium text-red-700 dark:text-red-300">
            {fileError}
          </p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t('batch.tool.style')}>
          {({ id: selectId }) => (
            <select
              id={selectId}
              value={style}
              onChange={(event) => setStyle(event.target.value)}
              className={inputClass}
            >
              <optgroup label={t('batch.tool.presets')}>
                {PRESETS.map((preset) => (
                  <option key={preset.id} value={preset.id}>
                    {t(`generator.customize.presets.${preset.id}`)}
                  </option>
                ))}
              </optgroup>
              {saved.length > 0 && (
                <optgroup label={t('generator.customize.saved.title')}>
                  {saved.map((s) => (
                    <option key={s.id} value={s.id}>
                      {t('generator.customize.saved.name', { number: s.number })}
                    </option>
                  ))}
                </optgroup>
              )}
            </select>
          )}
        </Field>
        {format === 'png' && (
          <Field label={t('generator.customize.advanced.pngSize')}>
            {({ id: selectId }) => (
              <select
                id={selectId}
                value={pngSize}
                onChange={(event) => setPngSize(Number(event.target.value) as PngSize)}
                className={inputClass}
              >
                {PNG_SIZES.map((size) => (
                  <option key={size} value={size}>
                    {t('generator.customize.advanced.pngSizeValue', { size })}
                  </option>
                ))}
              </select>
            )}
          </Field>
        )}
      </div>
      <ChoiceGroup<Format>
        legend={t('batch.tool.format')}
        name={`${id}-format`}
        value={format}
        onChange={setFormat}
        options={(['png', 'svg', 'pdf'] as const).map((value) => ({
          value,
          label: value.toUpperCase(),
        }))}
      />
      <label className="inline-flex min-h-11 cursor-pointer items-center gap-3 self-start text-sm font-medium">
        <input
          type="checkbox"
          checked={caption}
          onChange={(event) => setCaption(event.target.checked)}
          className="size-5 accent-accent"
        />
        {t('batch.tool.caption')}
      </label>

      {plan.rows.length > 0 && (
        <div className="flex flex-col gap-3" data-testid="batch-summary">
          <p aria-live="polite" className="font-medium">
            {t('batch.tool.summary', { count: ready.length })}
            {plan.skipped > 0 &&
              ` ${t('batch.tool.skipped', { count: plan.skipped, max: MAX_ROWS })}`}
          </p>
          {errors.length > 0 && (
            <ul className="flex flex-col gap-1 text-sm text-amber-900 dark:text-amber-200">
              {errors.slice(0, 5).map((row) => (
                <li key={row.line} className="flex items-start gap-2">
                  <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  {t('batch.tool.rowError', {
                    line: row.line,
                    reason:
                      row.result.status === 'error' ? t(`generator.errors.${row.result.code}`) : '',
                  })}
                </li>
              ))}
              {errors.length > 5 && (
                <li>{t('batch.tool.moreErrors', { count: errors.length - 5 })}</li>
              )}
            </ul>
          )}
          <ul
            className="grid grid-cols-4 gap-2 sm:grid-cols-8"
            aria-label={t('batch.tool.previews')}
          >
            {previews.map(
              (preview) =>
                preview && (
                  <li key={preview.name} className="flex flex-col items-center gap-1">
                    {/* eslint-disable-next-line @next/next/no-img-element -- a generated data URL */}
                    <img
                      src={preview.src}
                      alt=""
                      width={72}
                      height={72}
                      className="h-auto w-full"
                    />
                    <span className="w-full truncate text-center text-xs text-zinc-600 dark:text-zinc-400">
                      {preview.name}
                    </span>
                  </li>
                ),
            )}
          </ul>
        </div>
      )}

      <div className="flex flex-col gap-2">
        <button
          type="button"
          onClick={() => void download()}
          disabled={!ready.length || busy}
          className={`${buttonClass} min-h-12 bg-accent text-white hover:bg-accent-hover`}
        >
          {busy ? (
            <Loader2 className="size-5 motion-safe:animate-spin" aria-hidden="true" />
          ) : (
            <PackageOpen className="size-5" aria-hidden="true" />
          )}
          {busy
            ? t('batch.tool.progress', { done: progress.done, total: progress.total })
            : t('batch.tool.download', { count: ready.length })}
        </button>
        <p className="text-center text-xs text-zinc-600 dark:text-zinc-400">
          {t('batch.tool.local')}
        </p>
      </div>
    </section>
  );
}

const EMPTY: ReturnType<typeof loadStyles> = [];
let cached: ReturnType<typeof loadStyles> | null = null;
/** The saved styles, read once: useSyncExternalStore needs the same value on every call. */
function loadStylesOnce() {
  cached ??= loadStyles();
  return cached;
}
