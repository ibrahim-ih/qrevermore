'use client';

import { WifiOff } from 'lucide-react';
import { useLocale } from 'next-intl';
import { useEffect, useSyncExternalStore } from 'react';

import { DEFAULT_LOCALE } from '@/i18n/config.ts';

/** The tool pages kept for offline use (READER_PATH and BATCH_PATH, without their page text). */
const TOOL_PATHS = ['', '/qr-code-reader', '/batch'];

const subscribe = (onChange: () => void) => {
  window.addEventListener('online', onChange);
  window.addEventListener('offline', onChange);
  return () => {
    window.removeEventListener('online', onChange);
    window.removeEventListener('offline', onChange);
  };
};

/**
 * Offline mode: registers the worker of the production build (out/sw.js, written by
 * scripts/pages-build.ts), asks it to keep the tool pages of the current language, and says so
 * when the connection drops.
 */
export function OfflineSupport({ text }: { text: string }) {
  const locale = useLocale();
  const offline = useSyncExternalStore(
    subscribe,
    () => !navigator.onLine,
    () => false,
  );

  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return;
    const prefix = locale === DEFAULT_LOCALE ? '' : `/${locale}`;
    const start = () => {
      navigator.serviceWorker
        .register('/sw.js', { scope: '/' })
        .then(() => navigator.serviceWorker.ready)
        .then((registration) =>
          registration.active?.postMessage({
            type: 'warm',
            paths: TOOL_PATHS.map((path) => `${prefix}${path}` || '/'),
          }),
        )
        // Private windows and some browsers refuse workers: the site works the same online.
        .catch(() => undefined);
    };
    // After the page has loaded, so it never competes with the first render.
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => window.removeEventListener('load', start);
  }, [locale]);

  if (!offline) return null;
  return (
    <p
      role="status"
      data-testid="offline-banner"
      className="flex items-center justify-center gap-2 bg-zinc-900 px-4 py-2 text-center text-sm text-white dark:bg-zinc-100 dark:text-zinc-900"
    >
      <WifiOff className="size-4 shrink-0" aria-hidden="true" />
      {text}
    </p>
  );
}
