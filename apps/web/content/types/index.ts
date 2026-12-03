import type { QrContentType } from '@qrevermore/qr';

import type { Locale } from '@/i18n/config.ts';

import { ar } from './ar.ts';
import { de } from './de.ts';
import { en } from './en.ts';
import { es } from './es.ts';
import { fr } from './fr.ts';
import { pt } from './pt.ts';
import type { TypePage, TypePagesContent } from './types.ts';

export type { TypePage, TypePagesContent } from './types.ts';

const CONTENT: Record<Locale, TypePagesContent> = { en, fr, es, de, pt, ar };

/** The type pages' copy in a language. Server-only: it never ships in the page's JavaScript. */
export const typePages = (locale: Locale): TypePagesContent => CONTENT[locale];

export const typePage = (locale: Locale, type: QrContentType): TypePage =>
  CONTENT[locale].pages[type];
