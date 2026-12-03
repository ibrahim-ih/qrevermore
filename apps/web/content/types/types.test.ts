import { CONTENT_TYPES } from '@qrevermore/qr';
import { describe, expect, it } from 'vitest';

import { LOCALE_CODES } from '@/i18n/config.ts';
import { BRAND } from '@/lib/brand.ts';

import { typePages } from './index.ts';

describe.each(LOCALE_CODES)('type pages in %s', (locale) => {
  const { pages } = typePages(locale);

  it('cover every content type', () => {
    expect(Object.keys(pages).sort()).toEqual([...CONTENT_TYPES].sort());
  });

  it.each(CONTENT_TYPES)('%s fits the search snippet lengths', (type) => {
    const page = pages[type];
    expect(`${page.title} | ${BRAND.name}`.length, page.title).toBeLessThanOrEqual(60);
    expect(page.description.length, page.description).toBeLessThanOrEqual(155);
    expect(page.description.length, page.description).toBeGreaterThanOrEqual(90);
  });

  it('never repeats a title, a description or an intro', () => {
    for (const key of ['title', 'description', 'h1', 'intro'] as const) {
      const values = CONTENT_TYPES.map((type) => pages[type][key]);
      expect(new Set(values).size, key).toBe(values.length);
    }
  });

  it('are not copies of the English pages', () => {
    if (locale === 'en') return;
    const english = typePages('en').pages;
    for (const type of CONTENT_TYPES) {
      expect(pages[type].intro).not.toBe(english[type].intro);
      expect(pages[type].faq[0].a).not.toBe(english[type].faq[0].a);
    }
  });
});
