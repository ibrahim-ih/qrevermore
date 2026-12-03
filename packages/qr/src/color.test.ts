import { describe, expect, it } from 'vitest';

import { contrastRatio, parseHex, scanContrast } from './color.ts';

describe('parseHex', () => {
  it.each([
    ['#fff', [255, 255, 255]],
    ['#059669', [5, 150, 105]],
    ['#05966980', [5, 150, 105]],
    [' #ABCDEF ', [171, 205, 239]],
  ] as const)('%j → %j', (value, expected) => {
    expect(parseHex(value)).toEqual(expected);
  });

  it.each(['red', '#12', '#12345', ''])('refuses %j', (value) => {
    expect(parseHex(value)).toBeNull();
  });
});

describe('contrastRatio', () => {
  it('matches the WCAG values', () => {
    expect(contrastRatio('#000', '#fff')).toBeCloseTo(21, 5);
    expect(contrastRatio('#fff', '#fff')).toBe(1);
    expect(contrastRatio('#047857', '#ffffff')).toBeCloseTo(5.48, 1);
    expect(contrastRatio('#fff', 'nope')).toBeNull();
  });
});

describe('scanContrast', () => {
  it('rates dark on light as good', () => {
    expect(scanContrast('#111827', '#ffffff')).toMatchObject({ level: 'good', inverted: false });
  });

  it('flags inverted codes even with a high contrast', () => {
    expect(scanContrast('#ffffff', '#111827')).toMatchObject({ level: 'fair', inverted: true });
  });

  it('rates close colors as poor', () => {
    expect(scanContrast('#9ca3af', '#ffffff').level).toBe('poor');
    expect(scanContrast('#6b7280', '#ffffff').level).toBe('good');
    expect(scanContrast('#8a8f98', '#ffffff').level).toBe('fair');
  });

  it('treats invalid colors as poor', () => {
    expect(scanContrast('x', '#fff')).toEqual({ ratio: 1, level: 'poor', inverted: false });
  });
});
