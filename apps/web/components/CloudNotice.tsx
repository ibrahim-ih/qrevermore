import { Clock } from 'lucide-react';
import { useTranslations } from 'next-intl';

/**
 * Says that dynamic codes and scan statistics are coming, and that the codes made today are
 * static and work forever. Shown until the server features ship (NEXT_PUBLIC_CLOUD_ENABLED).
 */
export function CloudNotice() {
  const t = useTranslations();
  return (
    <p
      role="note"
      className="flex items-start gap-2 rounded-(--radius-card) border border-zinc-200 bg-zinc-50 p-3 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
    >
      <Clock className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <span>{t('cloud.soon')}</span>
    </p>
  );
}
