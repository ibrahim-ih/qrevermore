import { History, Trash2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';

import { clearRecent, listRecent, type RecentCode } from '@/lib/generator/history.ts';
import type { GeneratorState } from '@/lib/generator/state.ts';

interface RecentCodesProps {
  /** Changes after each download, to reload the list. */
  version: number;
  onRestore: (state: GeneratorState) => void;
}

/**
 * The last downloaded codes, kept in this browser only (IndexedDB). A click reopens one in the
 * generator; "Clear history" deletes them all. Loaded on demand, after the page.
 */
export default function RecentCodes({ version, onRestore }: RecentCodesProps) {
  const t = useTranslations();
  const [codes, setCodes] = useState<RecentCode[]>([]);

  useEffect(() => {
    let current = true;
    void listRecent().then((list) => {
      if (current) setCodes(list);
    });
    return () => {
      current = false;
    };
  }, [version]);

  if (codes.length === 0) return null;

  return (
    <section
      aria-labelledby="recent-codes"
      className="flex w-full flex-col gap-3"
      data-testid="recent-codes"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="recent-codes" className="flex items-center gap-2 text-lg font-semibold">
          <History className="size-5 text-accent dark:text-accent-on-dark" aria-hidden="true" />
          {t('generator.history.title')}
        </h2>
        <button
          type="button"
          onClick={() => void clearRecent().then(() => setCodes([]))}
          className="inline-flex min-h-11 items-center gap-2 rounded-(--radius-input) px-3 text-sm font-medium text-zinc-700 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          <Trash2 className="size-4" aria-hidden="true" />
          {t('generator.history.clear')}
        </button>
      </div>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">{t('generator.history.hint')}</p>
      <ul className="grid grid-cols-3 gap-3 sm:grid-cols-5">
        {codes.map((code) => (
          <li key={code.id}>
            <button
              type="button"
              onClick={() => {
                onRestore(code.state);
                window.scrollTo({
                  top: 0,
                  behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                    ? 'auto'
                    : 'smooth',
                });
              }}
              aria-label={t('generator.history.restore', { label: code.label })}
              className="flex w-full flex-col items-center gap-1 rounded-(--radius-input) border border-zinc-200 bg-white p-2 text-xs hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:border-zinc-800 dark:bg-zinc-900"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- a local data URL */}
              <img src={code.thumbnail} alt="" className="aspect-square w-full object-contain" />
              <span className="w-full truncate text-zinc-700 dark:text-zinc-300">
                {t(`generator.types.${code.type}`)}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
