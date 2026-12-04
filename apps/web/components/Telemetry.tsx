'use client';

import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { useEffect, useSyncExternalStore } from 'react';

import { analyticsEnabled, startAnalytics, stopAnalytics, trackPageview } from '@/lib/analytics.ts';
import { readConsent, subscribeConsent } from '@/lib/consent.ts';
import { installErrorCapture } from '@/lib/monitoring.ts';

import type { ConsentText } from './ConsentBanner.tsx';

// Only first visits need it: kept out of the page's main JavaScript.
const ConsentBanner = dynamic(() => import('./ConsentBanner.tsx').then((m) => m.ConsentBanner), {
  ssr: false,
});

/**
 * Page views, the analytics consent banner and browser error capture. Does nothing when neither
 * analytics nor Sentry is configured. Feature events are sent where they happen, with `track()`.
 */
export function Telemetry({ consentText }: { consentText: ConsentText }) {
  const pathname = usePathname();
  const consent = useSyncExternalStore(subscribeConsent, readConsent, () => undefined);

  useEffect(() => {
    installErrorCapture();
  }, []);

  useEffect(() => {
    if (consent === 'granted') startAnalytics();
    else if (consent === 'denied') stopAnalytics();
  }, [consent]);

  useEffect(() => {
    if (consent === 'granted') trackPageview();
  }, [pathname, consent]);

  // undefined: not hydrated yet; null: no answer (or it expired).
  if (!analyticsEnabled() || consent !== null) return null;
  return <ConsentBanner text={consentText} />;
}
