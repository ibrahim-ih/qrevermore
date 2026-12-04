import { describe, expect, it } from 'vitest';

import { LOCALE_CODES } from '@/i18n/config.ts';
import { BRAND } from '@/lib/brand.ts';

import { GUIDE_SLUGS, guides } from './index.ts';

describe.each(LOCALE_CODES)('guides in %s', (locale) => {
  const content = guides(locale);

  it('cover every guide', () => {
    expect(Object.keys(content.guides).sort()).toEqual([...GUIDE_SLUGS].sort());
  });

  it('fit the search snippet lengths', () => {
    expect(`${content.ui.title} | ${BRAND.name}`.length).toBeLessThanOrEqual(60);
    expect(content.ui.description.length).toBeLessThanOrEqual(155);
    for (const slug of GUIDE_SLUGS) {
      const guide = content.guides[slug];
      expect(`${guide.title} | ${BRAND.name}`.length, guide.title).toBeLessThanOrEqual(60);
      expect(guide.description.length, guide.description).toBeLessThanOrEqual(155);
      expect(guide.description.length, guide.description).toBeGreaterThanOrEqual(90);
      expect(guide.sections.length).toBeGreaterThanOrEqual(3);
    }
  });

  it('are not copies of the English guides', () => {
    if (locale === 'en') return;
    for (const slug of GUIDE_SLUGS) {
      expect(content.guides[slug].intro).not.toBe(guides('en').guides[slug].intro);
    }
  });
});
