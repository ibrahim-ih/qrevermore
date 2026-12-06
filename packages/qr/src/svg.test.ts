import { describe, expect, it } from 'vitest';

import { encodeMatrix } from './encode.ts';
import { clampLogoSize, clampQuietZone, renderSvg } from './svg.ts';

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

describe('renderSvg styles', () => {
  const PNG = 'data:image/png;base64,iVBORw0KGgo=';

  it.each(['rounded', 'dots', 'classy'] as const)('draws %s dots with curves', (dotStyle) => {
    const svg = renderSvg(matrix, { dotStyle });
    expect(svg).toContain('shape-rendering="geometricPrecision"');
    expect(/<path fill="#111827" d="([^"]+)"/.exec(svg)?.[1]).toMatch(/a0\.5 0\.5 0/);
  });

  it.each(['rounded', 'circle'] as const)('draws %s eyes with curves', (eyeStyle) => {
    const eyes = /<path fill="#111827" d="([^"]+)"\/><\/svg>$/.exec(
      renderSvg(matrix, { eyeStyle }),
    )?.[1];
    expect(eyes).toMatch(/a/);
  });

  it('places a logo on a plate and leaves the modules under it out', () => {
    const plain = renderSvg(matrix, { dotStyle: 'square' });
    const svg = renderSvg(matrix, { logo: { src: PNG, size: 0.3, plate: true } });
    expect(svg).toContain(`<image href="${PNG}"`);
    expect(svg).toMatch(/<path fill="#ffffff" d="M[^"]+"\/><image/);
    const width = (s: string) =>
      [...(/<path fill="#111827" d="([^"]+)"/.exec(s)?.[1] ?? '').matchAll(/h(\d+)v1/g)].reduce(
        (sum, m) => sum + Number(m[1]),
        0,
      );
    expect(width(svg)).toBeLessThan(width(plain));
  });

  it('draws no plate when asked, and clamps the logo size', () => {
    const svg = renderSvg(matrix, { logo: { src: PNG, size: 0.9, plate: false } });
    expect(svg).not.toMatch(/<path fill="#ffffff"/);
    // 30 % of 25 modules = 7.5, centered at 8.75 (+4 quiet zone).
    expect(svg).toContain('x="12.75" y="12.75" width="7.5" height="7.5"');
  });

  it.each([
    'https://evil.example/x.png',
    'data:image/svg+xml;base64,PHN2Zz4=',
    'data:image/png;base64,"><script>',
  ])('refuses the logo %j', (src) => {
    expect(() => renderSvg(matrix, { logo: { src } })).toThrow(
      expect.objectContaining({ code: 'INVALID_LOGO' }),
    );
  });
});

describe('clampLogoSize', () => {
  it.each([
    [undefined, 0.22],
    [0.05, 0.1],
    [0.25, 0.25],
    [1, 0.3],
  ])('%s → %s', (value, expected) => {
    expect(clampLogoSize(value)).toBe(expected);
  });
});

describe('renderSvg frame', () => {
  it('draws a taller image with the frame, the card and the escaped text', () => {
    const svg = renderSvg(matrix, {
      frame: { text: 'Scan <me> & go', color: '#047857' },
      size: 1000,
    });
    // 25 modules + 2 × 4 quiet zone = 33; frame border 1.5 on each side; band 6.6.
    expect(svg).toContain('viewBox="0 0 36 42.6"');
    expect(svg).toContain('width="1000" height="1183"');
    expect(svg).toContain('<path fill="#047857" d="M2.5 0h31');
    expect(svg).toContain('<g transform="translate(1.5 1.5)">');
    expect(svg).toContain('>Scan &lt;me&gt; &amp; go</text>');
    expect(svg).not.toMatch(/<g transform="translate\(1\.5 1\.5\)"><rect/);
  });

  it('draws only the frame when there is no text', () => {
    const svg = renderSvg(matrix, { frame: { text: '  ' } });
    expect(svg).toContain('viewBox="0 0 36 36"');
    expect(svg).not.toContain('<text');
  });

  it('keeps the card light with a transparent background', () => {
    expect(renderSvg(matrix, { background: null, frame: { text: 'Hi' } })).toContain(
      '<path fill="#ffffff" d="M3 1.5',
    );
  });
});

describe('renderSvg gradient', () => {
  it('fills the dots with a linear gradient spread over the code', () => {
    const svg = renderSvg(matrix, {
      foreground: '#064e3b',
      gradient: { type: 'linear', color: '#1D4ED8', angle: 0 },
    });
    // 25 modules from 4 to 29, left to right.
    expect(svg).toContain(
      '<defs><linearGradient id="qr-gradient-1" gradientUnits="userSpaceOnUse" x1="4" y1="16.5" x2="29" y2="16.5"><stop offset="0" stop-color="#064e3b"/><stop offset="1" stop-color="#1d4ed8"/></linearGradient></defs>',
    );
    expect(svg).toContain('<path fill="url(#qr-gradient-1)" d="M');
    // The eyes keep a flat color.
    expect(svg).toContain('<path fill="#064e3b" d="M4 4h7v7h-7z');
  });

  it('ends a diagonal gradient on the corners', () => {
    const svg = renderSvg(matrix, { gradient: { type: 'linear', color: '#000000', angle: 45 } });
    expect(svg).toContain('x1="4" y1="4" x2="29" y2="29"');
  });

  it('draws a radial gradient from the center to the corners', () => {
    const svg = renderSvg(matrix, { gradient: { type: 'radial', color: '#000000' } });
    expect(svg).toContain(
      '<radialGradient id="qr-gradient-1" gradientUnits="userSpaceOnUse" cx="16.5" cy="16.5" r="17.678">',
    );
  });

  it('refuses a gradient color that is not hex', () => {
    expect(() => renderSvg(matrix, { gradient: { type: 'radial', color: 'url(#x)' } })).toThrow(
      expect.objectContaining({ code: 'INVALID_COLOR' }),
    );
  });
});

describe('renderSvg two-part eyes', () => {
  it('gives the ring and the center their own color and shape', () => {
    const svg = renderSvg(matrix, {
      eyeColor: '#111111',
      eyeInnerColor: '#e11d48',
      eyeStyle: 'square',
      eyeInnerStyle: 'circle',
    });
    expect(svg).toContain('<path fill="#111111" d="M4 4h7v7h-7zM5 5v5h5v-5z');
    expect(svg).toMatch(/<path fill="#e11d48" d="M5\.7 7\.5a1\.8 1\.8 0 1 0 3\.6 0/);
    expect(svg).toContain('shape-rendering="geometricPrecision"');
  });

  it('keeps one path when both parts share a color', () => {
    const svg = renderSvg(matrix, { eyeColor: '#111111', eyeInnerStyle: 'rounded' });
    expect(svg.match(/fill="#111111"/g)).toHaveLength(1);
  });
});

describe('renderSvg caption', () => {
  it('adds a line of text under the code, in the dots color', () => {
    const svg = renderSvg(matrix, { caption: '  qrevermore.com/menu \n', foreground: '#064e3b' });
    expect(svg).toMatch(/viewBox="0 0 33 36\.3"/);
    expect(svg).toContain('<rect width="33" height="36.3" fill="#ffffff"/>');
    expect(svg).toMatch(/<text [^>]*fill="#064e3b"[^>]*>qrevermore\.com\/menu<\/text>/);
  });

  it('cuts a long caption and puts it inside the frame', () => {
    const svg = renderSvg(matrix, { caption: 'x'.repeat(200), frame: { text: 'Scan' } });
    expect(svg).toContain(`>${'x'.repeat(80)}<`);
    expect(svg).not.toContain('x'.repeat(81));
    expect(svg.match(/<text /g)).toHaveLength(2);
  });

  it('draws nothing for an empty caption', () => {
    expect(renderSvg(matrix, { caption: '  ' })).toBe(renderSvg(matrix));
  });
});

describe('renderSvg new shapes', () => {
  it.each(['diamond', 'vertical', 'horizontal'] as const)('draws %s dots', (dotStyle) => {
    const svg = renderSvg(matrix, { dotStyle });
    expect(svg).toContain('shape-rendering="geometricPrecision"');
    expect(svg).not.toBe(renderSvg(matrix, { dotStyle: 'rounded' }));
  });

  it('draws leaf eyes', () => {
    const svg = renderSvg(matrix, { eyeStyle: 'leaf' });
    expect(svg).toContain(
      'M6.5 4h4.5v4.5a2.5 2.5 0 0 1 -2.5 2.5h-4.5v-4.5a2.5 2.5 0 0 1 2.5 -2.5z',
    );
  });
});
