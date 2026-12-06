import { describe, expect, it } from 'vitest';

import { buildReview } from './review.ts';

describe('buildReview', () => {
  it('opens the review box of a place from its ID', () => {
    expect(buildReview({ placeId: ' ChIJN1t_tDeuEmsRUsoyG83frY4 ' })).toBe(
      'https://search.google.com/local/writereview?placeid=ChIJN1t_tDeuEmsRUsoyG83frY4',
    );
  });

  it('keeps a review link from Google Business Profile', () => {
    expect(buildReview({ placeId: 'https://g.page/r/CbZ1abcdEFGH123/review' })).toBe(
      'https://g.page/r/CbZ1abcdEFGH123/review',
    );
    expect(buildReview({ placeId: 'g.page/r/CbZ1abcdEFGH123/review' })).toBe(
      'https://g.page/r/CbZ1abcdEFGH123/review',
    );
  });

  it('refuses anything else', () => {
    expect(() => buildReview({ placeId: '' })).toThrow(
      expect.objectContaining({ code: 'EMPTY_CONTENT' }),
    );
    expect(() => buildReview({ placeId: 'my restaurant' })).toThrow(
      expect.objectContaining({ code: 'INVALID_PLACE_ID' }),
    );
    expect(() => buildReview({ placeId: 'https://example.com/review' })).toThrow(
      expect.objectContaining({ code: 'INVALID_PLACE_ID' }),
    );
  });
});
