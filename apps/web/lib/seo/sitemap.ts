import { CONTENT_TYPES } from '@qrevermore/qr';

import { BATCH_PATH, BATCH_UPDATED } from '@/content/batch/index.ts';
import { GUIDE_SLUGS, GUIDES_UPDATED } from '@/content/guides/index.ts';
import { READER_PATH, READER_UPDATED } from '@/content/reader/index.ts';
import { DEFAULT_LOCALE, LOCALE_CODES, type Locale } from '@/i18n/config.ts';

import { localizedPath } from '../alternates.ts';
import { publicEnv } from '../env.ts';
import { LEGAL } from '../legal.ts';

export interface SitemapPage {
  /** Path without the locale prefix: "/", "/privacy"… */
  path: string;
  /** Languages the page exists in. */
  locales: Locale[];
  lastModified: string;
}

/** Last change to the home page content. Update it with the content. */
export const SITE_UPDATED = '2026-12-03';

/**
 * Every indexable page and the languages it exists in. Add your pages here; a page that exists
 * in some languages only lists those.
 */
export async function sitemapPages(): Promise<SitemapPage[]> {
  const pages: SitemapPage[] = [
    { path: '/', locales: [...LOCALE_CODES], lastModified: SITE_UPDATED },
    ...CONTENT_TYPES.map((type) => ({
      path: `/${type}`,
      locales: [...LOCALE_CODES],
      lastModified: SITE_UPDATED,
    })),
    { path: READER_PATH, locales: [...LOCALE_CODES], lastModified: READER_UPDATED },
    { path: BATCH_PATH, locales: [...LOCALE_CODES], lastModified: BATCH_UPDATED },
    { path: '/guides', locales: [...LOCALE_CODES], lastModified: GUIDES_UPDATED },
    ...GUIDE_SLUGS.map((slug) => ({
      path: `/guides/${slug}`,
      locales: [...LOCALE_CODES],
      lastModified: GUIDES_UPDATED,
    })),
    { path: '/contact', locales: [...LOCALE_CODES], lastModified: SITE_UPDATED },
    ...['/privacy', '/terms', '/legal'].map((path) => ({
      path,
      locales: [...LOCALE_CODES],
      lastModified: LEGAL.updated,
    })),
  ];
  return pages.filter((p) => p.locales.length > 0);
}

export const absolute = (locale: Locale, path: string) =>
  new URL(localizedPath(locale, path), publicEnv.NEXT_PUBLIC_SITE_URL).toString();

/** One sitemap entry per language version, each listing all versions (hreflang alternates). */
export function sitemapEntries(pages: readonly SitemapPage[]) {
  return pages.flatMap((page) =>
    page.locales.map((locale) => ({
      url: absolute(locale, page.path),
      lastModified: page.lastModified,
      alternates: {
        languages: Object.fromEntries([
          ...page.locales.map((l) => [l, absolute(l, page.path)]),
          ...(page.locales.includes(DEFAULT_LOCALE)
            ? [['x-default', absolute(DEFAULT_LOCALE, page.path)]]
            : []),
        ]),
      },
    })),
  );
}
