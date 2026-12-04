'use client';

import { Link } from '@/i18n/navigation.ts';
import { saveConsent } from '@/lib/consent.ts';

export interface ConsentText {
  /** What is measured, with which service, and what never is. */
  message: string;
  accept: string;
  refuse: string;
  /** Link to the privacy policy. */
  more: string;
  /** Accessible name of the banner. */
  label: string;
}

// Accept and refuse look the same: refusing must be as easy as accepting (CNIL).
const button =
  'inline-flex min-h-11 flex-1 items-center justify-center rounded-lg border border-zinc-300 bg-white px-4 font-medium text-zinc-900 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:flex-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800';

/** Asks once whether Google Analytics may set its cookies. Nothing is loaded before a yes. */
export function ConsentBanner({ text }: { text: ConsentText }) {
  return (
    <section
      aria-label={text.label}
      data-testid="consent-banner"
      className="fixed inset-x-2 bottom-2 z-50 mx-auto max-w-3xl rounded-(--radius-card) border border-zinc-200 bg-white/95 p-4 text-sm shadow-lg backdrop-blur sm:inset-x-4 sm:bottom-4 dark:border-zinc-800 dark:bg-zinc-950/95"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <p className="text-pretty text-zinc-700 sm:flex-1 dark:text-zinc-300">
          {text.message}{' '}
          <Link href="/privacy" className="underline underline-offset-2 hover:no-underline">
            {text.more}
          </Link>
        </p>
        <div className="flex gap-2">
          <button type="button" className={button} onClick={() => saveConsent('denied')}>
            {text.refuse}
          </button>
          <button type="button" className={button} onClick={() => saveConsent('granted')}>
            {text.accept}
          </button>
        </div>
      </div>
    </section>
  );
}
