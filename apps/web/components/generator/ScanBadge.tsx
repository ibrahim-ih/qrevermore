import { AlertTriangle, CheckCircle2, Wand2 } from 'lucide-react';
import { useTranslations } from 'next-intl';

import type { DesignPatch } from '@/lib/generator/design.ts';
import type { ScanState } from '@/lib/generator/useScanCheck.ts';

interface ScanBadgeProps {
  scan: ScanState;
  onFix: (patch: DesignPatch) => void;
}

/**
 * The result of reading the code back on the device: a quiet check mark when it scans, a clear
 * warning and a one-click fix (already verified to work) when it doesn't.
 */
export function ScanBadge({ scan, onFix }: ScanBadgeProps) {
  const t = useTranslations();
  return (
    <div aria-live="polite" data-testid="scan-badge" className="min-h-6 w-full text-sm">
      {/* While checking, nothing: the result follows within a few milliseconds. */}
      {scan.status === 'done' && scan.report.issue === null && (
        <p className="flex items-center justify-center gap-2 font-medium text-accent dark:text-accent-on-dark">
          <CheckCircle2 className="size-4" aria-hidden="true" />
          {t('generator.scan.ok')}
        </p>
      )}
      {scan.status === 'done' && scan.report.issue !== null && (
        <div
          role="status"
          className="flex flex-col gap-2 rounded-(--radius-input) border border-amber-300 bg-amber-50 p-3 text-amber-950 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-50"
        >
          <p className="flex items-start gap-2 font-medium">
            <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {t(`generator.scan.issue.${scan.report.issue}`)}
          </p>
          {scan.report.fix ? (
            <button
              type="button"
              onClick={() => scan.report.fix && onFix(scan.report.fix.patch)}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-(--radius-input) bg-white px-3 font-semibold text-zinc-900 shadow-sm ring-1 ring-amber-300 hover:bg-amber-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:bg-zinc-900 dark:text-zinc-100 dark:ring-amber-800 dark:hover:bg-zinc-800"
            >
              <Wand2 className="size-4" aria-hidden="true" />
              {t(`generator.scan.fix.${scan.report.fix.id}`)}
            </button>
          ) : (
            <p className="text-xs">{t('generator.scan.noFix')}</p>
          )}
        </div>
      )}
    </div>
  );
}
