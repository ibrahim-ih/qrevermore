import { describe, expect, it } from 'vitest';

import { encodeMatrix } from './encode.ts';
import { clampQuietZone, renderSvg } from './svg.ts';

const matrix = encodeMatrix('https://qrevermore.com');

describe('renderSvg', () => {
  it('renders a standalone SVG with the default colors and quiet zone', () => {
    const svg = renderSvg(matrix);
    expect(svg).toMatch(/^<svg xmlns="http:\/\/www.w3.org\/2000\/svg" viewBox="0 0 33 33"/);
    expect(svg).toContain('shape-rendering="crispEdges"');
    expect(svg).toContain('<rect width="33" height="33" fill="#ffffff"/>');
    expect(svg).toContain('<path fill="#111827" d="M');
    expect(svg).not.toContain('width="33" height="33" shape');
    expect(svg.endsWith('</svg>')).toBe(true);
  });

  it('applies colors, size and a transparent background', () => {
    const svg = renderSvg(matrix, {
      foreground: '#047857',
      eyeColor: '#ABCDEF',
      background: null,
      size: 1024,
    });
    expect(svg).toContain('width="1024" height="1024"');
    expect(svg).not.toContain('<rect');
    expect(svg).toContain('<path fill="#047857"');
    expect(svg).toContain('<path fill="#abcdef" d="M4 4h7v7h-7z');
  });

  it('gives the image an escaped accessible name', () => {
    const svg = renderSvg(matrix, { label: 'QR code for "Tom & Jerry" <Wi-Fi>' });
    expect(svg).toContain(
      'role="img" aria-label="QR code for &quot;Tom &amp; Jerry&quot; &lt;Wi-Fi&gt;"',
    );
    expect(svg).toContain('<title>QR code for &quot;Tom &amp; Jerry&quot; &lt;Wi-Fi&gt;</title>');
  });

  it.each(['red', '#12', 'url(#x)', '#fff" onload="x'])('refuses the color %j', (value) => {
    expect(() => renderSvg(matrix, { foreground: value })).toThrow(
      expect.objectContaining({ code: 'INVALID_COLOR' }),
    );
  });

  it('draws one square per dark module outside the eyes', () => {
    const svg = renderSvg(matrix, { quietZone: 2 });
    const data = /<path fill="#111827" d="([^"]+)"/.exec(svg)?.[1] ?? '';
    const width = [...data.matchAll(/h(\d+)v1/g)].reduce((sum, m) => sum + Number(m[1]), 0);
    const dark = matrix.modules.flatMap((row, y) =>
      row.filter((on, x) => on && !(x < 7 && y < 7) && !(x >= 18 && y < 7) && !(x < 7 && y >= 18)),
    ).length;
    expect(width).toBe(dark);
  });
});

describe('clampQuietZone', () => {
  it.each([
    [undefined, 4],
    [Number.NaN, 4],
    [0, 2],
    [3.4, 3],
    [20, 8],
  ])('%s → %i', (value, expected) => {
    expect(clampQuietZone(value)).toBe(expected);
  });
});
