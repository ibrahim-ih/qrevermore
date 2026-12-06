import { describe, expect, it } from 'vitest';

import { DEFAULT_DESIGN } from './design.ts';
import { addStyle, MAX_STYLES, parseStyles, removeStyle } from './styles.ts';

describe('saved styles', () => {
  it('adds a style first, numbered after the highest, without its preset', () => {
    const one = addStyle([], DEFAULT_DESIGN, 'a');
    const two = addStyle(one, { ...DEFAULT_DESIGN, foreground: '#000000' }, 'b');
    expect(two.map((s) => [s.id, s.number])).toEqual([
      ['b', 2],
      ['a', 1],
    ]);
    expect(two[0]?.design.preset).toBeNull();
    expect(addStyle(removeStyle(two, 'a'), DEFAULT_DESIGN, 'c')[0]?.number).toBe(3);
  });

  it('keeps at most the newest styles', () => {
    let styles = addStyle([], DEFAULT_DESIGN, '0');
    for (let i = 1; i <= MAX_STYLES + 2; i++) styles = addStyle(styles, DEFAULT_DESIGN, `${i}`);
    expect(styles).toHaveLength(MAX_STYLES);
    expect(styles[0]?.id).toBe(`${MAX_STYLES + 2}`);
  });

  it('reads back what it wrote and ignores anything broken', () => {
    const styles = addStyle([], { ...DEFAULT_DESIGN, caption: { text: 'hi' } }, 'a');
    expect(parseStyles(JSON.stringify(styles))).toEqual(styles);
    expect(parseStyles(null)).toEqual([]);
    expect(parseStyles('{oops')).toEqual([]);
    expect(parseStyles('{"a":1}')).toEqual([]);
    expect(parseStyles('[{"id":1},null,{"id":"x","number":1,"design":{}}]')).toEqual([
      { id: 'x', number: 1, design: { ...DEFAULT_DESIGN, gradient: null, caption: null } },
    ]);
  });
});
