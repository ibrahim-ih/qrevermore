import { renderSvg, type QrMatrix, type SvgOptions } from '@qrevermore/qr';
import { QrCode } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useMemo } from 'react';

import type { GenerateResult } from '@/lib/generator/result.ts';

interface QrPreviewProps {
  result: GenerateResult;
  /** Accessible description of the code ("QR code for the Wi-Fi network Home"). */
  label: string;
  /** Colors, shapes, logo and margin of the design. */
  options: SvgOptions;
}

/**
 * The live code, on a white card in both themes so it looks like the printed object. Shown as an
 * <img> of the SVG (data URL): crisp at any size, with a real text alternative.
 */
export function QrPreview({ result, label, options }: QrPreviewProps) {
  const t = useTranslations();
  const matrix: QrMatrix | null = result.status === 'ready' ? result.matrix : null;
  const src = useMemo(
    () =>
      matrix
        ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(renderSvg(matrix, options))}`
        : null,
    [matrix, options],
  );

  let status: string;
  if (result.status === 'ready') status = t('generator.preview.static');
  else if (result.status === 'error') status = t(`generator.errors.${result.code}`);
  else status = t('generator.preview.blank');

  return (
    <figure className="flex items-center gap-4 lg:flex-col lg:gap-3">
      <div className="aspect-square w-28 shrink-0 rounded-(--radius-card) bg-white p-1.5 shadow-(--shadow-card) ring-1 ring-zinc-900/5 sm:w-36 lg:w-full lg:p-3 dark:ring-white/10">
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element -- a generated data URL, nothing to optimize
          <img
            src={src}
            alt={label}
            width={512}
            height={512}
            className="size-full object-contain"
            data-testid="qr-preview"
          />
        ) : (
          <div
            className={`flex size-full items-center justify-center rounded-(--radius-input) border-2 border-dashed ${
              result.status === 'error' ? 'border-amber-400' : 'border-zinc-300'
            }`}
          >
            <QrCode className="size-10 text-zinc-300 lg:size-16" aria-hidden="true" />
          </div>
        )}
      </div>
      <figcaption
        aria-live="polite"
        className={`text-sm lg:text-center ${
          result.status === 'error'
            ? 'font-medium text-amber-900 dark:text-amber-200'
            : 'text-zinc-600 dark:text-zinc-400'
        }`}
        data-testid="qr-status"
      >
        {status}
        {matrix && (
          <span className="block text-xs text-zinc-500 dark:text-zinc-400">
            {t('generator.preview.size', { size: matrix.size })}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
