import { encodeMatrix } from '@qrevermore/qr';
import { Resvg } from '@resvg/resvg-js';
import jsQR from 'jsqr';
import { describe, expect, it } from 'vitest';

import { DEFAULT_DESIGN, type Design, newLogo, updateDesign } from './design.ts';
import { candidateFixes, checkScan, colorIssue, darken, type Decoder } from './scan.ts';

/** The browser decoder, in Node: resvg draws the SVG on white, jsQR reads it. */
const decode: Decoder = async (svg) => {
  const image = new Resvg(svg, { background: '#ffffff' }).render();
  const pixels = new Uint8ClampedArray(
    image.pixels.buffer,
    image.pixels.byteOffset,
    image.pixels.length,
  );
  return jsQR(pixels, image.width, image.height)?.data ?? null;
};

const PAYLOAD = 'https://qrevermore.com/menu';
const LOGO = `data:image/png;base64,${new Resvg(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><rect width="10" height="10" fill="#111"/><circle cx="5" cy="5" r="3" fill="#e11d48"/></svg>',
  { fitTo: { mode: 'width', value: 100 } },
)
  .render()
  .asPng()
  .toString('base64')}`;

const design = (patch: Partial<Design>): Design => ({ ...DEFAULT_DESIGN, preset: null, ...patch });

describe('darken', () => {
  it('reaches a safe contrast against the background', () => {
    expect(darken('#cccccc', '#ffffff')).toMatch(/^#[0-9a-f]{6}$/);
    expect(darken('#cccccc', '#ffffff')).not.toBe('#cccccc');
  });
});

describe('colorIssue', () => {
  it('accepts the default design', () => {
    expect(colorIssue(DEFAULT_DESIGN)).toBeNull();
  });

  it('finds low contrast and inverted colors', () => {
    expect(colorIssue(design({ foreground: '#bbbbbb' }))).toBe('lowContrast');
    expect(colorIssue(design({ eyeColor: '#bbbbbb' }))).toBe('lowContrast');
    expect(colorIssue(design({ foreground: '#ffffff', background: '#111827' }))).toBe('inverted');
  });
});

describe('candidateFixes', () => {
  it('proposes the fixes that fit the design', () => {
    const ids = candidateFixes(
      design({
        foreground: '#bbbbbb',
        dotStyle: 'dots',
        quietZone: 2,
        logo: { ...newLogo(LOGO, 'x.png'), plate: false, size: 0.3 },
      }),
    ).map((fix) => fix.id);
    expect(ids).toEqual(['darkerDots', 'logoPlate', 'smallerLogo', 'widerMargin', 'roundedDots']);
  });

  it('swaps inverted colors', () => {
    expect(candidateFixes(design({ foreground: '#ffffff', background: '#000000' }))[0]).toEqual({
      id: 'swapColors',
      patch: {
        foreground: '#000000',
        background: '#ffffff',
        gradient: null,
        eyeColor: '#000000',
        eyeInnerColor: '#000000',
      },
    });
  });
});

describe('gradient and eye colors', () => {
  it('checks the contrast of every gradient color and of both parts of the eyes', () => {
    expect(colorIssue(design({ gradient: { type: 'linear', color: '#e4e4e7', angle: 0 } }))).toBe(
      'lowContrast',
    );
    expect(colorIssue(design({ eyeInnerColor: '#fde68a' }))).toBe('lowContrast');
    expect(colorIssue(design({ gradient: { type: 'radial', color: '#1e3a8a', angle: 0 } }))).toBe(
      null,
    );
  });

  it('darkens only the colors that need it', () => {
    const fix = candidateFixes(
      design({
        gradient: { type: 'linear', color: '#e4e4e7', angle: 45 },
        eyeInnerColor: '#fde68a',
      }),
    ).find((f) => f.id === 'darkerDots');
    expect(fix?.patch.foreground).toBe(DEFAULT_DESIGN.foreground);
    expect(fix?.patch.eyeColor).toBe(DEFAULT_DESIGN.eyeColor);
    expect(fix?.patch.gradient).toMatchObject({ type: 'linear', angle: 45 });
    expect(fix?.patch.gradient?.color).not.toBe('#e4e4e7');
    expect(colorIssue(updateDesign(DEFAULT_DESIGN, fix?.patch ?? {}))).toBeNull();
  });
});

describe('checkScan', () => {
  const matrix = encodeMatrix(PAYLOAD, { errorCorrection: 'H' });

  it('reports nothing for a design that scans', async () => {
    expect(await checkScan(matrix, PAYLOAD, DEFAULT_DESIGN, decode)).toEqual({
      issue: null,
      fix: null,
    });
  });

  it('flags dots that are too light, and the fix makes the code scan', async () => {
    const bad = design({ foreground: '#d4d4d8', eyeColor: '#d4d4d8' });
    const report = await checkScan(matrix, PAYLOAD, bad, decode);
    expect(report.issue).not.toBeNull();
    expect(report.fix?.id).toBe('darkerDots');
    const fixed = updateDesign(bad, report.fix?.patch ?? {});
    expect(await checkScan(matrix, PAYLOAD, fixed, decode)).toEqual({ issue: null, fix: null });
  });

  it('fixes inverted colors by swapping them', async () => {
    const bad = design({
      foreground: '#ffffff',
      background: '#111827',
      eyeColor: '#ffffff',
      eyeInnerColor: '#ffffff',
    });
    const report = await checkScan(matrix, PAYLOAD, bad, decode);
    expect(report).toMatchObject({ issue: 'inverted', fix: { id: 'swapColors' } });
  });

  it('flags a code that cannot be read, and tells when no fix works', async () => {
    const unreadable: Decoder = async () => null;
    expect(await checkScan(matrix, PAYLOAD, DEFAULT_DESIGN, unreadable)).toEqual({
      issue: 'unreadable',
      fix: null,
    });
  });

  it('shrinks or plates a logo that breaks the code', async () => {
    // A decoder that only reads codes whose logo is small, like an old phone would.
    const picky: Decoder = async (svg) => {
      const width = Number(/<image [^>]*width="([\d.]+)"/.exec(svg)?.[1] ?? 0);
      return width > 8 ? null : decode(svg);
    };
    const bad = design({ logo: { ...newLogo(LOGO, 'x.png'), size: 0.3 } });
    const report = await checkScan(matrix, PAYLOAD, bad, picky);
    expect(report).toMatchObject({ issue: 'unreadable', fix: { id: 'smallerLogo' } });
  });

  it('combines fixes when no single one is enough', async () => {
    const bad = design({ foreground: '#d4d4d8', eyeColor: '#d4d4d8', dotStyle: 'dots' });
    const pickyDots: Decoder = async (svg) =>
      svg.includes('a0.5 0.5 0 1 0 1 0') ? null : decode(svg);
    const report = await checkScan(matrix, PAYLOAD, bad, pickyDots);
    expect(report.fix?.id).toBe('all');
    expect(report.fix?.patch).toMatchObject({ dotStyle: 'rounded' });
  });
});
