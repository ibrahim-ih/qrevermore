import { Check, Gauge, Loader2, Scissors, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

import { type Design, svgOptionsOf } from '@/lib/generator/design.ts';
import type { GenerateResult } from '@/lib/generator/result.ts';
import {
  type Raster,
  type RobustnessReport,
  score,
  stripTracking,
  testRobustness,
  TRIALS,
} from '@/lib/generator/robustness.ts';

/** Draws an SVG on a white canvas and returns its pixels. */
async function rasterize(svg: string, width: number): Promise<Raster> {
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const height = Math.round((width * (image.naturalHeight || 1)) / (image.naturalWidth || 1));
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) throw new Error('Canvas 2D is not available.');
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, width, height);
    context.drawImage(image, 0, 0, width, height);
    return { width, height, data: context.getImageData(0, 0, width, height).data };
  } finally {
    URL.revokeObjectURL(url);
  }
}

interface CodeHealthProps {
  result: GenerateResult;
  design: Design;
  /** The link as typed, when the type is a link: offers to drop its tracking parameters. */
  url: string | null;
  onUrl: (url: string) => void;
}

/**
 * Under the preview: a shorter link when tracking parameters can go, and a simulated field
 * test (far away, blurred, dim light, damaged) run on the device on demand.
 */
export default function CodeHealth({ result, design, url, onUrl }: CodeHealthProps) {
  const t = useTranslations();
  const [report, setReport] = useState<{ for: GenerateResult; report: RobustnessReport } | null>(
    null,
  );
  const [busy, setBusy] = useState(false);
  const shorter = url ? stripTracking(url) : null;
  const current = report?.for === result ? report.report : null;

  async function run() {
    if (result.status !== 'ready') return;
    setBusy(true);
    try {
      const { default: jsQR } = await import('jsqr');
      const outcome = await testRobustness(result.matrix, result.payload, svgOptionsOf(design), {
        rasterize,
        // Printed codes are dark on light: skipping the inverted pass halves the work.
        decode: (r) =>
          jsQR(r.data, r.width, r.height, { inversionAttempts: 'dontInvert' })?.data ?? null,
      });
      setReport({ for: result, report: outcome });
    } finally {
      setBusy(false);
    }
  }

  if (result.status !== 'ready') return null;
  const passed = current ? score(current) : 0;

  return (
    <div className="flex flex-col gap-2 text-sm" data-testid="code-health">
      {shorter && (
        <div className="flex flex-col gap-1 rounded-(--radius-input) bg-zinc-50 p-3 dark:bg-zinc-800/60">
          <p>{t('generator.health.tracking', { count: (url ?? '').length - shorter.length })}</p>
          <button
            type="button"
            onClick={() => onUrl(shorter)}
            className="inline-flex min-h-11 items-center gap-2 self-start rounded-(--radius-input) font-semibold text-accent hover:underline focus-visible:outline-2 focus-visible:outline-accent dark:text-accent-on-dark"
          >
            <Scissors className="size-4" aria-hidden="true" />
            {t('generator.health.removeTracking')}
          </button>
        </div>
      )}
      {!current ? (
        <button
          type="button"
          onClick={() => void run()}
          disabled={busy}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-(--radius-input) px-3 font-medium text-zinc-700 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-50 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          {busy ? (
            <Loader2 className="size-4 motion-safe:animate-spin" aria-hidden="true" />
          ) : (
            <Gauge className="size-4" aria-hidden="true" />
          )}
          {t('generator.health.run')}
        </button>
      ) : (
        <div
          aria-live="polite"
          data-testid="robustness"
          data-score={passed}
          className="flex flex-col gap-2 rounded-(--radius-input) border border-zinc-200 p-3 dark:border-zinc-800"
        >
          <p className="font-semibold">
            {t(
              `generator.health.verdict.${passed === 4 ? 'strong' : passed === 3 ? 'good' : 'fragile'}`,
            )}
          </p>
          <ul className="grid grid-cols-2 gap-1">
            {TRIALS.map((trial) => (
              <li key={trial} className="flex items-center gap-1.5">
                {current[trial] ? (
                  <Check
                    className="size-4 shrink-0 text-accent dark:text-accent-on-dark"
                    aria-hidden="true"
                  />
                ) : (
                  <X
                    className="size-4 shrink-0 text-red-700 dark:text-red-300"
                    aria-hidden="true"
                  />
                )}
                <span>
                  {t(`generator.health.trials.${trial}`)}
                  <span className="sr-only">
                    {' '}
                    {current[trial] ? t('generator.health.passed') : t('generator.health.failed')}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          {passed < 4 && (
            <p className="text-zinc-600 dark:text-zinc-400">{t('generator.health.advice')}</p>
          )}
        </div>
      )}
    </div>
  );
}
