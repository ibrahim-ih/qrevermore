import { describe, expect, it } from 'vitest';

import { LOCALE_CODES } from '@/i18n/config.ts';
import { BRAND } from '@/lib/brand.ts';
import { REDIRECTORS, SHORTENERS } from '@/lib/reader/analyze.ts';

import { readerPage } from './index.ts';

describe.each(LOCALE_CODES)('reader page in %s', (locale) => {
  const page = readerPage(locale);

  it('fits the search snippet lengths', () => {
    expect(`${page.title} | ${BRAND.name}`.length, page.title).toBeLessThanOrEqual(60);
    expect(page.description.length, page.description).toBeLessThanOrEqual(155);
    expect(page.description.length, page.description).toBeGreaterThanOrEqual(90);
  });

  it('is not a copy of the English page', () => {
    if (locale === 'en') return;
    expect(page.intro).not.toBe(readerPage('en').intro);
    expect(page.faq[0].a).not.toBe(readerPage('en').faq[0].a);
  });
});

it('the copy’s count of services stays true', () => {
  const services = new Set([...Object.values(REDIRECTORS), ...Object.values(SHORTENERS)]);
  expect(services.size).toBeGreaterThan(25);
});
