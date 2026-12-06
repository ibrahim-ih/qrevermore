import type { Locale } from '@/i18n/config.ts';

import { ar } from './ar.ts';
import { de } from './de.ts';
import { en } from './en.ts';
import { es } from './es.ts';
import { fr } from './fr.ts';
import { pt } from './pt.ts';
import type { BatchPage } from './types.ts';

export type { BatchPage } from './types.ts';

/** Path of the bulk generator, in every language. */
export const BATCH_PATH = '/batch';

/** Last change to the bulk generator copy. Update it with the content. */
export const BATCH_UPDATED = '2026-12-06';

const CONTENT: Record<Locale, BatchPage> = { en, fr, es, de, pt, ar };

/** The bulk generator's copy in a language. Server-only: it never ships in the page's JavaScript. */
export const batchPage = (locale: Locale): BatchPage => CONTENT[locale];
