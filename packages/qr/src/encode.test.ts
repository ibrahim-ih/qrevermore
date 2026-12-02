import { describe, expect, it } from 'vitest';

import { encodeMatrix, finderOrigins, isFinderModule } from './encode.ts';

describe('encodeMatrix', () => {
  it('uses the smallest version and error correction M by default', () => {
    const m = encodeMatrix('https://qrevermore.com');
    expect(m.errorCorrection).toBe('M');
    expect(m.version).toBe(2);
    expect(m.size).toBe(25);
    expect(m.modules).toHaveLength(25);
    expect(m.modules.every((row) => row.length === 25)).toBe(true);
  });

  it('needs a larger version for a higher error correction', () => {
    const text = 'https://qrevermore.com/fr/wifi?utm_source=flyer';
    expect(encodeMatrix(text, { errorCorrection: 'H' }).version).toBeGreaterThan(
      encodeMatrix(text, { errorCorrection: 'L' }).version,
    );
  });

  it('stores uppercase and digits compactly', () => {
    expect(encodeMatrix('0'.repeat(40)).version).toBeLessThan(encodeMatrix('a'.repeat(40)).version);
  });

  it('encodes a lone surrogate instead of throwing', () => {
    expect(encodeMatrix('half \ud83d emoji').size).toBeGreaterThan(0);
  });

  it('refuses empty content', () => {
    expect(() => encodeMatrix('')).toThrow(expect.objectContaining({ code: 'EMPTY_CONTENT' }));
  });

  it('explains when the content is too long', () => {
    expect(() => encodeMatrix('x'.repeat(2400), { errorCorrection: 'H' })).toThrow(
      expect.objectContaining({ code: 'CONTENT_TOO_LONG' }),
    );
  });

  it('draws the finder patterns where they belong', () => {
    const { size, modules } = encodeMatrix('finder');
    for (const [ox, oy] of finderOrigins(size)) {
      expect(modules[oy]?.[ox]).toBe(true); // outer ring
      expect(modules[oy + 1]?.[ox + 1]).toBe(false); // white ring
      expect(modules[oy + 3]?.[ox + 3]).toBe(true); // pupil
    }
  });
});

describe('isFinderModule', () => {
  it.each([
    [0, 0, true],
    [6, 6, true],
    [7, 0, false],
    [14, 0, true],
    [13, 6, false],
    [0, 14, true],
    [14, 14, false],
    [10, 10, false],
  ])('(%i, %i) in a 21 × 21 code → %s', (x, y, expected) => {
    expect(isFinderModule(21, x, y)).toBe(expected);
  });
});
