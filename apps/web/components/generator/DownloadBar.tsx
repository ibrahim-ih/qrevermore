import { qrFileName, renderSvg, svgToPng } from '@qrevermore/qr';
import { Check, Download } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';

import { track } from '@/lib/analytics.ts';
import { type Design, svgOptionsOf } from '@/lib/generator/design.ts';
import { saveFile } from '@/lib/generator/download.ts';
import type { GenerateResult } from '@/lib/generator/result.ts';

type Format = 'png' | 'svg';

interface DownloadBarProps {
  /** The (debounced) result shown in the preview: enables the buttons. */
  result: GenerateResult;
  /**
   * The code for what is typed right now, with its accessible description. Downloads use it, so
   * a click within the preview delay never saves the previous content.
   */
  latest: () => { result: GenerateResult; label: string; design: Design; saved?: () => void };
}

/** PNG (primary) and SVG downloads of the current code, made on the device. */
export function DownloadBar({ result, latest }: DownloadBarProps) {
  const t = useTranslations();
  const [state, setState] = useState<{ format: Format; status: 'busy' | 'done' | 'error' } | null>(
    null,
  );
  const ready = result.status === 'ready';

  useEffect(() => {
    if (state?.status !== 'done') return;
    const timer = setTimeout(() => setState(null), 2000);
    return () => clearTimeout(timer);
  }, [state]);

  async function download(format: Format) {
    const { result: current, label, design, saved } = latest();
    if (current.status !== 'ready') return;
    setState({ format, status: 'busy' });
    try {
      const size = design.pngSize;
      const svg = renderSvg(current.matrix, { ...svgOptionsOf(design), size, label });
      const blob =
        format === 'png' ? await svgToPng(svg, size) : new Blob([svg], { type: 'image/svg+xml' });
      saveFile(blob, qrFileName(current.content, format));
      setState({ format, status: 'done' });
      saved?.();
      track({
        name: 'qr_downloaded',
        props: {
          type: current.content.type,
          format,
          has_logo: design.logo !== null,
          preset: design.preset ?? 'custom',
        },
      });
    } catch {
      setState({ format, status: 'error' });
    }
  }

  const icon = (format: Format) =>
    state?.format === format && state.status === 'done' ? (
      <Check className="size-5 motion-safe:animate-pop" aria-hidden="true" />
    ) : (
      <Download className="size-5" aria-hidden="true" />
    );

  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-2 lg:flex-col">
        <button
          type="button"
          onClick={() => download('png')}
          disabled={!ready || state?.status === 'busy'}
          className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-(--radius-input) bg-accent px-4 font-semibold whitespace-nowrap text-white shadow-sm hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50"
        >
          {icon('png')}
          {state?.format === 'png' && state.status === 'done'
            ? t('generator.download.done')
            : t('generator.download.png')}
        </button>
        <button
          type="button"
          onClick={() => download('svg')}
          disabled={!ready || state?.status === 'busy'}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-(--radius-input) border border-zinc-300 bg-white px-4 font-semibold whitespace-nowrap hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800"
        >
          {icon('svg')}
          {state?.format === 'svg' && state.status === 'done'
            ? t('generator.download.done')
            : t('generator.download.svg')}
        </button>
      </div>
      <p aria-live="polite" className="text-center text-xs text-zinc-600 dark:text-zinc-400">
        {state?.status === 'error' ? (
          <span className="font-medium text-red-700 dark:text-red-300">
            {t('generator.download.error')}
          </span>
        ) : (
          t('generator.download.local')
        )}
      </p>
    </div>
  );
}
