import { describe, expect, it } from 'vitest';

import { analyticsEnabled, pageLocation } from './analytics.ts';
import { CONSENT_MAX_AGE, parseConsent } from './consent.ts';
import { scrub } from './monitoring.ts';
import { originOf } from './security.ts';

describe('Google Analytics', () => {
  it('is off without a GA4 measurement ID', () => {
    expect(analyticsEnabled('')).toBe(false);
    expect(analyticsEnabled('UA-1234-1')).toBe(false);
    expect(analyticsEnabled('G-ABC123XYZ')).toBe(true);
  });

  it('receives page addresses without fragment and with campaign parameters only', () => {
    expect(pageLocation('https://example.com/fr/wifi?ref=x&utm_source=news#d=abc')).toBe(
      'https://example.com/fr/wifi?utm_source=news',
    );
    expect(pageLocation('https://example.com/?q=secret#d=wifi-password')).toBe(
      'https://example.com/',
    );
  });
});

describe('consent', () => {
  const now = Date.UTC(2026, 11, 4);
  const stored = (choice: string, at: number) => JSON.stringify({ choice, at });

  it('keeps an answer for six months', () => {
    expect(parseConsent(stored('granted', now - 1000), now)).toBe('granted');
    expect(parseConsent(stored('denied', now - CONSENT_MAX_AGE + 1000), now)).toBe('denied');
    expect(parseConsent(stored('granted', now - CONSENT_MAX_AGE), now)).toBe(null);
  });

  it('never reads a yes from missing or malformed data', () => {
    expect(parseConsent(null, now)).toBe(null);
    expect(parseConsent('yes', now)).toBe(null);
    expect(parseConsent(stored('maybe', now), now)).toBe(null);
    expect(parseConsent(JSON.stringify({ choice: 'granted' }), now)).toBe(null);
    expect(parseConsent(stored('granted', now + 60_000), now)).toBe(null);
  });
});

describe('error reports', () => {
  it('never carry email addresses', () => {
    expect(scrub('Invalid address jane.doe@mail.example (form)')).toBe(
      'Invalid address [email] (form)',
    );
    expect(scrub('Failed to fetch https://api.example.com/v1/jobs')).toContain('api.example.com');
  });

  it('allow the DSN ingest host, without the key', () => {
    expect(originOf('https://k3y@o123.ingest.sentry.io/456')).toBe('https://o123.ingest.sentry.io');
  });
});
