import type { Locale } from '@/i18n/config.ts';

import { ar } from './ar.ts';
import { de } from './de.ts';
import { en } from './en.ts';
import { es } from './es.ts';
import { fr } from './fr.ts';
import { pt } from './pt.ts';
import type { ReaderPage } from './types.ts';

export type { ReaderPage } from './types.ts';

/** Path of the reader page, in every language. */
export const READER_PATH = '/qr-code-reader';

/** Last change to the reader page copy. Update it with the content. */
export const READER_UPDATED = '2026-12-05';

const CONTENT: Record<Locale, ReaderPage> = { en, fr, es, de, pt, ar };

/** The reader page's copy in a language. Server-only: it never ships in the page's JavaScript. */
export const readerPage = (locale: Locale): ReaderPage => CONTENT[locale];
