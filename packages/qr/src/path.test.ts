import { describe, expect, it } from 'vitest';

import { parsePath, type Segment } from './path.ts';

const end = (segments: Segment[]) => {
  const last = segments.findLast((s) => s.op !== 'Z');
  return last?.op === 'M' || last?.op === 'L' || last?.op === 'C' ? [last.x, last.y] : null;
};

describe('parsePath', () => {
  it('turns relative moves, lines and closes into absolute segments', () => {
    expect(parsePath('M4 4h7v7h-7zM5 5v5h5v-5z')).toEqual([
      { op: 'M', x: 4, y: 4 },
      { op: 'L', x: 11, y: 4 },
      { op: 'L', x: 11, y: 11 },
      { op: 'L', x: 4, y: 11 },
      { op: 'Z' },
      { op: 'M', x: 5, y: 5 },
      { op: 'L', x: 5, y: 10 },
      { op: 'L', x: 10, y: 10 },
      { op: 'L', x: 10, y: 5 },
      { op: 'Z' },
    ]);
  });

  it('reads absolute commands, implicit lines and curves', () => {
    expect(parsePath('M0 0 1 1L2 0H5V-3C0 0 1 1 2 2c1 1 2 2 3 3')).toEqual([
      { op: 'M', x: 0, y: 0 },
      { op: 'L', x: 1, y: 1 },
      { op: 'L', x: 2, y: 0 },
      { op: 'L', x: 5, y: 0 },
      { op: 'L', x: 5, y: -3 },
      { op: 'C', x1: 0, y1: 0, x2: 1, y2: 1, x: 2, y: 2 },
      { op: 'C', x1: 3, y1: 3, x2: 4, y2: 4, x: 5, y: 5 },
    ]);
  });

  it('turns a circle drawn with two half arcs into four quarter curves on the circle', () => {
    const segments = parsePath('M0 5a5 5 0 1 0 10 0a5 5 0 1 0 -10 0z');
    const curves = segments.filter((s) => s.op === 'C');
    expect(curves).toHaveLength(4);
    for (const c of curves) {
      if (c.op !== 'C') continue;
      expect(Math.hypot(c.x - 5, c.y - 5)).toBeCloseTo(5, 6);
    }
    // Sweep 0 from the left point goes down first (y grows downward in SVG).
    expect((curves[0] as Extract<Segment, { op: 'C' }>).y).toBeCloseTo(10, 6);
    expect(end(segments)).toEqual([0, 5]);
  });

  it('draws a quarter-circle corner with the 4/3·tan(θ/4) handles', () => {
    const [, curve] = parsePath('M0 0a1 1 0 0 1 1 1');
    expect(curve).toMatchObject({ op: 'C', x: 1, y: 1 });
    if (curve?.op !== 'C') throw new Error('curve expected');
    expect(curve.x1).toBeCloseTo(0.5523, 4);
    expect(curve.y1).toBeCloseTo(0, 6);
    expect(curve.x2).toBeCloseTo(1, 6);
    expect(curve.y2).toBeCloseTo(0.4477, 4);
  });

  it('scales up radii too small to reach the end point, and draws a line for zero radii', () => {
    const [, ...curves] = parsePath('M0 0A1 1 0 0 1 10 0');
    expect(end([{ op: 'M', x: 0, y: 0 }, ...curves])).toEqual([10, 0]);
    expect(parsePath('M0 0a0 3 0 0 1 4 0')).toEqual([
      { op: 'M', x: 0, y: 0 },
      { op: 'L', x: 4, y: 0 },
    ]);
  });

  it.each(['M0', 'Z1 2', 'M0 0Q1 1 2 2', '3 4'])('refuses %j', (d) => {
    expect(() => parsePath(d)).toThrow(SyntaxError);
  });
});
