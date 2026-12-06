import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { deflateSync, inflateSync } from 'node:zlib';

import { Resvg } from '@resvg/resvg-js';
import jsQR from 'jsqr';
import { describe, expect, it } from 'vitest';

import { encodeMatrix } from './encode.ts';
import {
  helveticaBoldWidth,
  type PrintEnv,
  type PrintOptions,
  type RasterImage,
  renderEps,
  renderPdf,
  renderScenePdf,
} from './print.ts';
import { businessCard, KIT_PAGES, mmToPt, tableTent, wifiCard } from './kits.ts';
import { drawQr } from './svg.ts';

/** What the browser gives, in Node: resvg for the logo pixels, a block of ink for text. */
const env: PrintEnv = {
  async decodeImage(src) {
    const image = new Resvg(
      `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><image href="${src}" width="64" height="64"/></svg>`,
    ).render();
    return { width: image.width, height: image.height, rgba: new Uint8Array(image.pixels) };
  },
  async rasterizeText(text, pixels) {
    const width = Math.ceil([...text].length * pixels * 0.6);
    const rgba = new Uint8Array(width * pixels * 2 * 4);
    for (let y = pixels / 2; y < (pixels * 3) / 2; y++)
      for (let x = 0; x < width; x++) rgba[(y * width + x) * 4 + 3] = 255;
    return { width, height: pixels * 2, rgba };
  },
  deflate: async (data) => new Uint8Array(deflateSync(data)),
};

const matrix = encodeMatrix('https://qrevermore.com/menu', { errorCorrection: 'H' });

/** Half transparent logo: the PDF must keep its transparency in a soft mask. */
const LOGO = `data:image/png;base64,${new Resvg(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><circle cx="5" cy="5" r="4" fill="#e11d48"/></svg>',
  { fitTo: { mode: 'width', value: 64 } },
)
  .render()
  .asPng()
  .toString('base64')}`;

const FULL: PrintOptions = {
  foreground: '#064e3b',
  gradient: { type: 'linear', color: '#1d4ed8', angle: 45 },
  eyeColor: '#111827',
  eyeInnerColor: '#b91c1c',
  dotStyle: 'rounded',
  eyeStyle: 'square',
  eyeInnerStyle: 'circle',
  logo: { src: LOGO, size: 0.22, plate: true },
  frame: { text: 'Scannez (menu) \\ café' },
  label: 'QR code for the menu',
};

const latin1 = (bytes: Uint8Array) => Buffer.from(bytes).toString('latin1');

/** The streams of a PDF, inflated. */
function streams(pdf: string): string[] {
  return [...pdf.matchAll(/\/Length (\d+) >>\nstream\n/g)].map((m) => {
    const start = (m.index ?? 0) + m[0].length;
    return inflateSync(Buffer.from(pdf.slice(start, start + Number(m[1])), 'latin1')).toString(
      'latin1',
    );
  });
}

describe('renderPdf', () => {
  it('writes a valid PDF whose cross-reference table points at every object', async () => {
    const pdf = latin1(await renderPdf(matrix, FULL, env));
    expect(pdf.startsWith('%PDF-1.4\n')).toBe(true);
    expect(pdf.endsWith('%%EOF\n')).toBe(true);
    const startxref = Number(/startxref\n(\d+)\n%%EOF\n$/.exec(pdf)?.[1]);
    expect(pdf.slice(startxref, startxref + 4)).toBe('xref');
    const entries = [...pdf.slice(startxref).matchAll(/^(\d{10}) 00000 n $/gm)];
    expect(entries.length).toBeGreaterThan(5);
    entries.forEach((entry, index) => {
      const offset = Number(entry[1]);
      expect(pdf.slice(offset, offset + `${index + 1} 0 obj`.length)).toBe(`${index + 1} 0 obj`);
    });
    expect(pdf).toContain(`/Size ${entries.length + 1} /Root 1 0 R`);
  });

  it('keeps the design: gradient shading, eye colors, logo with transparency, frame text', async () => {
    const pdf = latin1(await renderPdf(matrix, FULL, env));
    // 6 cm wide by default, taller with the frame.
    expect(pdf).toMatch(/\/MediaBox \[0 0 170\.08 2\d\d\.\d+\]/);
    expect(pdf).toContain('/ShadingType 2 /ColorSpace /DeviceRGB');
    expect(pdf).toContain('/C0 [0.0235 0.3059 0.2314] /C1 [0.1137 0.3059 0.8471]');
    expect(pdf).toMatch(/\/SMask \d+ 0 R/);
    expect(pdf).toContain('/BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding');
    const content = streams(pdf).find((s) => s.includes(' cm\n')) ?? '';
    expect(content).toMatch(/^[\d.]+ 0 0 -[\d.]+ 0 2\d\d\.\d+ cm/);
    expect(content).toContain('/Sh1 sh');
    expect(content).toContain('0.7255 0.1098 0.1098 rg'); // #b91c1c centers
    expect(content).toMatch(/ c\n/); // rounded dots and round centers are curves
    expect(content).toContain('/Im1 Do');
    expect(content).toContain('(Scannez \\(menu\\) \\\\ caf\xe9) Tj');
    expect(pdf).toContain('/Title <FEFF0051005200200063006F0064006500200066006F0072');
  });

  it('draws the text of other scripts as a stencil in the frame color', async () => {
    const pdf = latin1(
      await renderPdf(matrix, { frame: { text: 'امسح الرمز', color: '#047857' } }, env),
    );
    expect(pdf).not.toContain('/Font');
    expect(pdf).toContain('/ImageMask true /BitsPerComponent 1 /Decode [1 0]');
    expect(streams(pdf).find((s) => s.includes(' cm\n'))).toMatch(/q 1 1 1 rg [\d.]+ 0 0 -/);
  });

  it('stays small and flat for a plain code', async () => {
    const pdf = latin1(await renderPdf(matrix, { width: 72 }, env));
    expect(pdf).toContain('/MediaBox [0 0 72 72]');
    expect(pdf).not.toContain('/Shading');
    expect(pdf).not.toContain('/XObject');
    expect(pdf.length).toBeLessThan(4000);
  });
});

describe('renderEps', () => {
  it('writes an EPS header, the gradient as a shading and the text centered by the printer', async () => {
    const eps = latin1(await renderEps(matrix, FULL, env));
    expect(eps.startsWith('%!PS-Adobe-3.0 EPSF-3.0\n%%BoundingBox: 0 0 171 2')).toBe(true);
    expect(eps).toContain('%%LanguageLevel: 3');
    expect(eps).toContain('%%Title: QR code for the menu');
    expect(eps).toContain('/ShadingType 2');
    expect(eps).toContain('shfill');
    expect(eps).toContain('/Encoding ISOLatin1Encoding def');
    expect(eps).toContain('(Scannez \\(menu\\) \\\\ caf\\351) dup stringwidth pop 2 div neg');
    expect(eps).toMatch(/\/qrimg1 \[\n<~[\s\S]+~>\n\] def/);
    expect(eps.match(/\bgsave\b/g)?.length).toBe(eps.match(/\bgrestore\b/g)?.length);
    expect(eps.endsWith('showpage\n%%EOF\n')).toBe(true);
    // Only printable ASCII and line breaks: safe for every PostScript workflow.
    expect(eps).toMatch(/^[\n -~]*$/);
  });

  it('draws the text of other scripts as an image mask', async () => {
    const eps = latin1(await renderEps(matrix, { frame: { text: 'امسح' } }, env));
    expect(eps).toContain('imagemask');
    expect(eps).not.toContain('QRFont');
  });

  it('encodes image data in ASCII85 that decodes back', async () => {
    const eps = latin1(await renderEps(matrix, { logo: { src: LOGO } }, env));
    const encoded = /\/qrimg1 \[\n<~([\s\S]+?)~>\n\] def/.exec(eps)?.[1]?.replace(/\s/g, '') ?? '';
    const bytes: number[] = [];
    for (const group of encoded.replace(/z/g, '!!!!!').match(/.{1,5}/g) ?? []) {
      const padded = group.padEnd(5, 'u');
      let value = 0;
      for (const c of padded) value = value * 85 + c.charCodeAt(0) - 33;
      const chunk = [24, 16, 8, 0].map((shift) => (value >>> shift) & 0xff);
      bytes.push(...chunk.slice(0, group.length - 1));
    }
    const pixels = inflateSync(Buffer.from(bytes));
    expect(pixels.length).toBe(64 * 64 * 3);
  });
});

/** Renders a file with Ghostscript when it is installed (CI); null otherwise. */
function ghostscript(file: Uint8Array, extension: string): RasterImage | null {
  try {
    execFileSync('gs', ['--version'], { stdio: 'ignore' });
  } catch {
    return null;
  }
  const dir = mkdtempSync(join(tmpdir(), 'qr-print-'));
  try {
    const input = join(dir, `code.${extension}`);
    writeFileSync(input, file);
    const output = join(dir, 'code.png');
    execFileSync(
      'gs',
      [
        '-q',
        '-dSAFER',
        '-dBATCH',
        '-dNOPAUSE',
        '-dEPSCrop',
        '-sDEVICE=png16m',
        '-r300',
        `-sOutputFile=${output}`,
        input,
      ],
      { stdio: 'pipe' },
    );
    const png = readFileSync(output).toString('base64');
    const rendered = new Resvg(
      `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1600"><rect width="100%" height="100%" fill="#fff"/><image href="data:image/png;base64,${png}" width="1200" height="1600" preserveAspectRatio="xMidYMin meet"/></svg>`,
    ).render();
    return { width: rendered.width, height: rendered.height, rgba: rendered.pixels };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

describe.each([
  ['PDF', 'pdf', renderPdf],
  ['EPS', 'eps', renderEps],
] as const)('%s rendered by Ghostscript', (_, extension, render) => {
  it.each([
    ['the full design', FULL],
    [
      'a radial gradient and round eyes',
      {
        gradient: { type: 'radial', color: '#1e3a8a' },
        dotStyle: 'dots',
        eyeStyle: 'circle',
      } as PrintOptions,
    ],
    ['a transparent background', { background: null, frame: { text: 'Scan me' } } as PrintOptions],
  ])(
    'scans with %s',
    async (_, options) => {
      const image = ghostscript(await render(matrix, options, env), extension);
      if (!image) return; // Ghostscript is installed in CI only.
      const pixels = new Uint8ClampedArray(
        image.rgba.buffer,
        image.rgba.byteOffset,
        image.rgba.length,
      );
      expect(jsQR(pixels, image.width, image.height)?.data).toBe('https://qrevermore.com/menu');
    },
    30_000,
  );
});

describe('helveticaBoldWidth', () => {
  it('uses the Helvetica-Bold widths', () => {
    expect(helveticaBoldWidth('Scan me')).toBeCloseTo(4.113);
    expect(helveticaBoldWidth('café')).toBeCloseTo(2.001);
  });
});

describe('printable kits rendered by Ghostscript', () => {
  const code = drawQr(matrix, { foreground: '#064e3b', frame: { text: 'Scan me' } });
  it.each([
    [
      'wifi-card',
      wifiCard(
        code,
        { title: 'Wi-Fi', subtitle: 'Scan', lines: [{ label: 'Network', value: 'Café' }] },
        '#047857',
      ),
    ],
    ['table-tent', tableTent(code, { headline: 'Scan for the menu', subline: 'مرحبا' }, '#7c2d12')],
    ['business-card', businessCard(code, { name: 'Sara', lines: ['Designer'] }, '#4c1d95')],
  ] as const)(
    'the %s scans',
    async (kit, scene) => {
      const pdf = await renderScenePdf(scene, mmToPt(KIT_PAGES[kit].width), kit, env);
      expect(new TextDecoder().decode(pdf.subarray(0, 8))).toBe('%PDF-1.4');
      const image = ghostscript(pdf, 'pdf');
      if (!image) return; // Ghostscript is installed in CI only.
      // The tent has the code twice: read the lower (upright) half on its own.
      const top = kit === 'table-tent' ? Math.round((image.width * 210) / 297 / 2) : 0;
      const pixels = new Uint8ClampedArray(
        image.rgba.buffer,
        image.rgba.byteOffset + top * image.width * 4,
        (image.height - top) * image.width * 4,
      );
      expect(jsQR(pixels, image.width, image.height - top)?.data).toBe(
        'https://qrevermore.com/menu',
      );
    },
    30_000,
  );
});
