import { QrError } from '../errors.ts';
import { buildUrl } from './url.ts';

/** A Google review code: it opens the "write a review" box of a place. */
export interface ReviewContent {
  /**
   * The place's ID (from Google's Place ID Finder, "ChIJ…"), or the review link Google
   * Business Profile gives ("https://g.page/r/…/review").
   */
  placeId: string;
}

const PLACE_ID = /^[A-Za-z0-9_-]{16,}$/;

/** Google's hosts for review links (g.page short links, search and maps). */
const GOOGLE_HOST = /(^|\.)(g\.page|google\.[a-z.]+|goo\.gl|maps\.app\.goo\.gl)$/i;

export function buildReview({ placeId }: ReviewContent): string {
  const value = placeId.trim();
  if (!value) throw new QrError('EMPTY_CONTENT', 'The Place ID is empty.');
  if (PLACE_ID.test(value)) return `https://search.google.com/local/writereview?placeid=${value}`;
  // A review link copied from Google Business Profile is kept as it is.
  if (/[./]/.test(value)) {
    const url = buildUrl(value);
    const host = /^https?:/i.test(url) ? new URL(url).hostname : '';
    if (GOOGLE_HOST.test(host)) return url;
  }
  throw new QrError('INVALID_PLACE_ID', `Not a Google Place ID or review link: ${value}`);
}
