import { describe, expect, it } from 'vitest';

import { normalizeHex } from './design.ts';

describe('normalizeHex', () => {
  it.each([
    ['#ABC', '#aabbcc'],
    ['abc123', '#abc123'],
    [' #059669 ', '#059669'],
  ])('%j → %j', (input, expected) => {
    expect(normalizeHex(input)).toBe(expected);
  });

  it.each(['#12', '#1234', 'zzz', '#05966980', ''])('waits on %j', (input) => {
    expect(normalizeHex(input)).toBeNull();
  });
});
