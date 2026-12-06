import type { QrMatrix } from './encode.ts';
import { parsePath, type Segment } from './path.ts';
import {
  drawQr,
  FRAME_FONT,
  type Paint,
  type Scene,
  type SceneItem,
  type SvgOptions,
} from './svg.ts';

/** Pixels of an image, 4 bytes (RGBA) per pixel, rows from the top. */
export interface RasterImage {
  width: number;
  height: number;
  rgba: Uint8Array | Uint8ClampedArray;
}

/**
 * What the print writers need from the platform. The default works in the browser (canvas and
 * CompressionStream, nothing leaves the device); tests pass their own.
 */
export interface PrintEnv {
  /** Decodes a logo data URL into pixels. */
  decodeImage: (src: string) => Promise<RasterImage>;
  /**
   * Draws one line of bold text `pixels` high (opaque where the text is), for scripts the
   * printers' built-in font lacks (Arabic, emoji…).
   */
  rasterizeText: (text: string, pixels: number) => Promise<RasterImage>;
  /** zlib compression (PDF and PostScript FlateDecode). */
  deflate: (data: Uint8Array) => Promise<Uint8Array>;
}

export interface PrintOptions extends Omit<SvgOptions, 'size'> {
  /** Width of the page in points (1/72 inch); 170 pt is 6 cm. */
  width?: number;
}

/** Default page width: 6 cm. Vector output, so it can be scaled to any size when placed. */
export const DEFAULT_PRINT_WIDTH = 170.08;

/** Height, in pixels, the text of other scripts is drawn at: sharp at a few centimeters wide. */
const TEXT_PIXELS = 240;

/** Characters the printers' built-in Helvetica can show (Latin-1). */
const LATIN1 = /^[\u0020-\u007e\u00a0-\u00ff]*$/;

/**
 * Advance widths of Helvetica-Bold (Adobe's AFM, 1/1000 em) for U+0020–U+007E and U+00A0–U+00FF:
 * the PDF centers frame text itself, the same way on every device.
 */
const HELVETICA_BOLD_ASCII = [
  278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556,
  556, 556, 556, 556, 556, 556, 556, 333, 333, 584, 584, 584, 611, 975, 722, 722, 722, 722, 667,
  611, 778, 722, 278, 556, 722, 611, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667,
  667, 611, 333, 278, 333, 584, 556, 333, 556, 611, 556, 611, 556, 333, 611, 611, 278, 278, 556,
  278, 889, 611, 611, 611, 611, 389, 556, 333, 611, 556, 778, 556, 556, 500, 389, 280, 389, 584,
];
const HELVETICA_BOLD_LATIN1 = [
  278, 333, 556, 556, 556, 556, 280, 556, 333, 737, 370, 556, 584, 333, 737, 333, 400, 584, 333,
  333, 333, 611, 556, 278, 333, 333, 365, 556, 834, 834, 834, 611, 722, 722, 722, 722, 722, 722,
  1000, 722, 667, 667, 667, 667, 278, 278, 278, 278, 722, 722, 778, 778, 778, 778, 778, 584, 778,
  722, 722, 722, 722, 667, 667, 611, 556, 556, 556, 556, 556, 556, 889, 556, 556, 556, 556, 556,
  278, 278, 278, 278, 611, 611, 611, 611, 611, 611, 611, 584, 611, 611, 611, 611, 611, 556, 611,
  556,
];

/** Width of a Latin-1 text in Helvetica-Bold, in em. */
export function helveticaBoldWidth(text: string): number {
  let width = 0;
  for (const char of text) {
    const code = char.charCodeAt(0);
    width +=
      (code >= 0xa0 ? HELVETICA_BOLD_LATIN1[code - 0xa0] : HELVETICA_BOLD_ASCII[code - 0x20]) ??
      556;
  }
  return width / 1000;
}

/** Rounds to 4 decimals, short and exact enough for print coordinates. */
const f = (value: number): string => {
  const r = Math.round(value * 10000) / 10000;
  return Object.is(r, -0) ? '0' : String(r);
};

const rgb = (hex: string): [number, number, number] => {
  const h = hex.slice(1);
  const full = h.length === 3 ? [...h].map((c) => c + c).join('') : h.slice(0, 6);
  return [0, 2, 4].map((i) => Number.parseInt(full.slice(i, i + 2), 16) / 255) as [
    number,
    number,
    number,
  ];
};
const rgbText = (hex: string) => rgb(hex).map(f).join(' ');

/** Pixels → 8-bit RGB, composited on `backdrop` (null: no compositing), and 8-bit alpha. */
function splitChannels(image: RasterImage, backdrop: string | null) {
  const count = image.width * image.height;
  const color = new Uint8Array(count * 3);
  const alpha = new Uint8Array(count);
  const [br, bg, bb] = backdrop ? rgb(backdrop).map((c) => c * 255) : [0, 0, 0];
  let opaque = true;
  for (let i = 0; i < count; i++) {
    const a = image.rgba[i * 4 + 3] ?? 255;
    alpha[i] = a;
    if (a < 255) opaque = false;
    for (let c = 0; c < 3; c++) {
      const value = image.rgba[i * 4 + c] ?? 0;
      const back = [br, bg, bb][c] as number;
      color[i * 3 + c] = backdrop ? Math.round((value * a + back * (255 - a)) / 255) : value;
    }
  }
  return { color, alpha, opaque };
}

/** 1 bit per pixel, 1 where the text is, rows padded to a byte. */
function stencil(image: RasterImage): Uint8Array {
  const rowBytes = Math.ceil(image.width / 8);
  const bits = new Uint8Array(rowBytes * image.height);
  for (let y = 0; y < image.height; y++) {
    for (let x = 0; x < image.width; x++) {
      if ((image.rgba[(y * image.width + x) * 4 + 3] ?? 0) >= 128) {
        const index = y * rowBytes + (x >> 3);
        bits[index] = (bits[index] as number) | (0x80 >> (x & 7));
      }
    }
  }
  return bits;
}

/** Bounds of the opaque pixels, so a text image keeps only its ink. */
function inkBox(image: RasterImage) {
  let minX = image.width;
  let minY = image.height;
  let maxX = -1;
  let maxY = -1;
  for (let y = 0; y < image.height; y++) {
    for (let x = 0; x < image.width; x++) {
      if ((image.rgba[(y * image.width + x) * 4 + 3] ?? 0) >= 128) {
        minX = Math.min(minX, x);
        maxX = Math.max(maxX, x);
        minY = Math.min(minY, y);
        maxY = Math.max(maxY, y);
      }
    }
  }
  return maxX < 0 ? null : { minX, minY, maxX, maxY };
}

const latin1Bytes = (text: string) => Uint8Array.from(text, (c) => c.charCodeAt(0) & 0xff);

function concat(parts: Uint8Array[]): Uint8Array {
  const out = new Uint8Array(parts.reduce((sum, p) => sum + p.length, 0));
  let offset = 0;
  for (const part of parts) {
    out.set(part, offset);
    offset += part.length;
  }
  return out;
}

/** A text image placed in the drawing: an ink stencil, its box in drawing units, its color. */
interface PlacedText {
  bits: Uint8Array;
  width: number;
  height: number;
  x: number;
  y: number;
  w: number;
  h: number;
}

/** The text of other scripts as a stencil, centered where the SVG centers it. */
async function rasterText(
  item: Extract<SceneItem, { kind: 'text' }>,
  env: PrintEnv,
): Promise<PlacedText | null> {
  const image = await env.rasterizeText(item.text, TEXT_PIXELS);
  const box = inkBox(image);
  if (!box) return null;
  const width = box.maxX - box.minX + 1;
  const height = box.maxY - box.minY + 1;
  const cropped: RasterImage = { width, height, rgba: new Uint8Array(width * height * 4) };
  for (let y = 0; y < height; y++) {
    const start = ((y + box.minY) * image.width + box.minX) * 4;
    cropped.rgba.set(image.rgba.subarray(start, start + width * 4), y * width * 4);
  }
  // The image is TEXT_PIXELS for one em; the ink keeps its place around the line's middle.
  const unit = item.size / TEXT_PIXELS;
  return {
    bits: stencil(cropped),
    width,
    height,
    x: item.x + (box.minX - image.width / 2) * unit,
    y: item.y + (box.minY - image.height / 2) * unit,
    w: width * unit,
    h: height * unit,
  };
}

/** Prepares what both writers need: the scene, the logo pixels and the text images. */
async function prepare(scene: Scene, pageWidth: number | undefined, env: PrintEnv) {
  const images = new Map<string, RasterImage>();
  const texts = new Map<SceneItem, PlacedText | null>();
  const visit = async (items: SceneItem[]) => {
    for (const item of items) {
      if (item.kind === 'group') await visit(item.items);
      if (item.kind === 'image' && !images.has(item.src))
        images.set(item.src, await env.decodeImage(item.src));
      if (item.kind === 'text' && !LATIN1.test(item.text))
        texts.set(item, await rasterText(item, env));
    }
  };
  await visit(scene.items);
  const width = pageWidth ?? DEFAULT_PRINT_WIDTH;
  const scale = width / scene.width;
  return { scene, images, texts, width, height: scene.height * scale, scale };
}

/** Distance from the middle of the em to the baseline, for Helvetica's capitals. */
const BASELINE = 0.35;

// ----- PDF ---------------------------------------------------------------------------------

const pdfPath = (segments: Segment[]) =>
  segments
    .map((s) => {
      switch (s.op) {
        case 'M':
          return `${f(s.x)} ${f(s.y)} m`;
        case 'L':
          return `${f(s.x)} ${f(s.y)} l`;
        case 'C':
          return `${f(s.x1)} ${f(s.y1)} ${f(s.x2)} ${f(s.y2)} ${f(s.x)} ${f(s.y)} c`;
        case 'Z':
          return 'h';
      }
    })
    .join('\n');

const pdfString = (text: string) => `(${text.replace(/[\\()]/g, (c) => `\\${c}`)})`;

/** A PDF text string for the document info: UTF-16BE with its byte order mark. */
function pdfInfoString(text: string): string {
  let hex = 'FEFF';
  for (let i = 0; i < text.length; i++) hex += text.charCodeAt(i).toString(16).padStart(4, '0');
  return `<${hex.toUpperCase()}>`;
}

function shadingDict(paint: Exclude<Paint, string>): string {
  const fn = `<< /FunctionType 2 /Domain [0 1] /C0 [${rgbText(paint.stops[0])}] /C1 [${rgbText(paint.stops[1])}] /N 1 >>`;
  return paint.kind === 'linear'
    ? `<< /ShadingType 2 /ColorSpace /DeviceRGB /Coords [${f(paint.x1)} ${f(paint.y1)} ${f(paint.x2)} ${f(paint.y2)}] /Function ${fn} /Extend [true true] >>`
    : `<< /ShadingType 3 /ColorSpace /DeviceRGB /Coords [${f(paint.cx)} ${f(paint.cy)} 0 ${f(paint.cx)} ${f(paint.cy)} ${f(paint.r)}] /Function ${fn} /Extend [true true] >>`;
}

/**
 * The code as a one-page vector PDF (1.4): paths, real gradients (shadings), the logo as an
 * image with its transparency, and the frame text in Helvetica Bold (or as a sharp stencil for
 * other scripts). The page is the size of the code, frame included.
 */
export function renderPdf(
  matrix: QrMatrix,
  options: PrintOptions = {},
  env: PrintEnv = browserPrintEnv(),
): Promise<Uint8Array> {
  return renderScenePdf(drawQr(matrix, options), options.width, options.label ?? 'QR code', env);
}

/**
 * Any scene (a code, a printable kit) as a one-page vector PDF `width` points wide (1/72 inch),
 * the height following the scene's proportions.
 */
export async function renderScenePdf(
  source: Scene,
  pageWidth: number | undefined,
  title: string,
  env: PrintEnv = browserPrintEnv(),
): Promise<Uint8Array> {
  const { scene, images, texts, width, height, scale } = await prepare(source, pageWidth, env);

  // Objects are numbered from 1; 1 catalog, 2 pages, 3 page, 4 content, 5 info, then resources.
  const objects: Array<Uint8Array | null> = [null, null, null, null, null];
  const add = (body: Uint8Array) => {
    objects.push(body);
    return objects.length;
  };
  const text = (s: string) => latin1Bytes(s);
  const stream = async (dict: string, data: Uint8Array) => {
    const packed = await env.deflate(data);
    return concat([
      text(`<< ${dict} /Filter /FlateDecode /Length ${packed.length} >>\nstream\n`),
      packed,
      text('\nendstream'),
    ]);
  };

  const shadings: string[] = [];
  const xobjects: string[] = [];
  const imageNames = new Map<string, string>();
  for (const [src, image] of images) {
    const { color, alpha, opaque } = splitChannels(image, null);
    let mask = '';
    if (!opaque) {
      const id = add(
        await stream(
          `/Type /XObject /Subtype /Image /Width ${image.width} /Height ${image.height} /ColorSpace /DeviceGray /BitsPerComponent 8`,
          alpha,
        ),
      );
      mask = ` /SMask ${id} 0 R`;
    }
    const id = add(
      await stream(
        `/Type /XObject /Subtype /Image /Width ${image.width} /Height ${image.height} /ColorSpace /DeviceRGB /BitsPerComponent 8${mask}`,
        color,
      ),
    );
    const name = `Im${xobjects.length + 1}`;
    xobjects.push(`/${name} ${id} 0 R`);
    imageNames.set(src, name);
  }
  let usesFont = false;

  const draw = async (items: SceneItem[]): Promise<string[]> => {
    const ops: string[] = [];
    for (const item of items) {
      switch (item.kind) {
        case 'rect':
          ops.push(`${rgbText(item.fill)} rg 0 0 ${f(item.width)} ${f(item.height)} re f`);
          break;
        case 'path': {
          const path = pdfPath(parsePath(item.d));
          if (typeof item.fill === 'string') {
            ops.push(`${rgbText(item.fill)} rg\n${path}\nf`);
          } else {
            const id = add(text(shadingDict(item.fill)));
            const name = `Sh${shadings.length + 1}`;
            shadings.push(`/${name} ${id} 0 R`);
            ops.push(`q\n${path}\nW n\n/${name} sh\nQ`);
          }
          break;
        }
        case 'image':
          ops.push(
            `q ${f(item.width)} 0 0 ${f(-item.height)} ${f(item.x)} ${f(item.y + item.height)} cm /${imageNames.get(item.src)} Do Q`,
          );
          break;
        case 'text': {
          if (LATIN1.test(item.text)) {
            usesFont = true;
            const x = item.x - (helveticaBoldWidth(item.text) * item.size) / 2;
            const y = item.y + BASELINE * item.size;
            ops.push(
              `BT ${rgbText(item.fill)} rg /F1 ${f(item.size)} Tf 1 0 0 -1 ${f(x)} ${f(y)} Tm ${pdfString(item.text)} Tj ET`,
            );
            break;
          }
          const placed = texts.get(item);
          if (!placed) break;
          const id = add(
            await stream(
              `/Type /XObject /Subtype /Image /Width ${placed.width} /Height ${placed.height} /ImageMask true /BitsPerComponent 1 /Decode [1 0]`,
              placed.bits,
            ),
          );
          const name = `Im${xobjects.length + 1}`;
          xobjects.push(`/${name} ${id} 0 R`);
          ops.push(
            `q ${rgbText(item.fill)} rg ${f(placed.w)} 0 0 ${f(-placed.h)} ${f(placed.x)} ${f(placed.y + placed.h)} cm /${name} Do Q`,
          );
          break;
        }
        case 'group': {
          const s = (item.scale ?? 1) * (item.flip ? -1 : 1);
          ops.push(
            `q ${f(s)} 0 0 ${f(s)} ${f(item.dx)} ${f(item.dy)} cm`,
            ...(await draw(item.items)),
            'Q',
          );
          break;
        }
      }
    }
    return ops;
  };

  // The drawing is in modules with y pointing down; PDF points go up from the bottom left.
  const content = [
    `${f(scale)} 0 0 ${f(-scale)} 0 ${f(height)} cm`,
    ...(await draw(scene.items)),
  ].join('\n');

  const resources = [
    usesFont
      ? '/Font << /F1 << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >> >>'
      : '',
    xobjects.length ? `/XObject << ${xobjects.join(' ')} >>` : '',
    shadings.length ? `/Shading << ${shadings.join(' ')} >>` : '',
  ]
    .filter(Boolean)
    .join(' ');

  objects[0] = text('<< /Type /Catalog /Pages 2 0 R >>');
  objects[1] = text('<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  objects[2] = text(
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${f(width)} ${f(height)}] /Resources << ${resources} >> /Contents 4 0 R >>`,
  );
  objects[3] = await stream('', text(content));
  objects[4] = text(`<< /Title ${pdfInfoString(title)} /Producer (QRevermore) >>`);

  const parts: Uint8Array[] = [
    text('%PDF-1.4\n%'),
    Uint8Array.of(0xe2, 0xe3, 0xcf, 0xd3),
    text('\n'),
  ];
  let offset = parts.reduce((sum, p) => sum + p.length, 0);
  const offsets: number[] = [];
  objects.forEach((body, index) => {
    const chunk = concat([text(`${index + 1} 0 obj\n`), body as Uint8Array, text('\nendobj\n')]);
    offsets.push(offset);
    offset += chunk.length;
    parts.push(chunk);
  });
  const xref = [
    `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`,
    ...offsets.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`),
    `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R /Info 5 0 R >>\nstartxref\n${offset}\n%%EOF\n`,
  ].join('');
  parts.push(text(xref));
  return concat(parts);
}

// ----- EPS ---------------------------------------------------------------------------------

/** ASCII85 with the `<~ ~>` delimiters, as PostScript strings read it. */
function ascii85(data: Uint8Array): string {
  let out = '<~';
  for (let i = 0; i < data.length; i += 4) {
    const chunk = data.subarray(i, i + 4);
    let value = 0;
    for (let j = 0; j < 4; j++) value = value * 256 + (chunk[j] ?? 0);
    if (value === 0 && chunk.length === 4) {
      out += 'z';
      continue;
    }
    const chars: string[] = [];
    for (let j = 0; j < 5; j++) {
      chars.unshift(String.fromCharCode(33 + (value % 85)));
      value = Math.floor(value / 85);
    }
    out += chars.slice(0, chunk.length + 1).join('');
  }
  // Lines of at most 255 characters, as the DSC asks.
  return `${out.replace(/(.{78})/g, '$1\n')}~>`;
}

const psPath = (segments: Segment[]) =>
  segments
    .map((s) => {
      switch (s.op) {
        case 'M':
          return `${f(s.x)} ${f(s.y)} moveto`;
        case 'L':
          return `${f(s.x)} ${f(s.y)} lineto`;
        case 'C':
          return `${f(s.x1)} ${f(s.y1)} ${f(s.x2)} ${f(s.y2)} ${f(s.x)} ${f(s.y)} curveto`;
        case 'Z':
          return 'closepath';
      }
    })
    .join('\n');

const psString = (text: string) =>
  `(${[...text]
    .map((c) => {
      const code = c.charCodeAt(0);
      if (c === '\\' || c === '(' || c === ')') return `\\${c}`;
      return code < 0x20 || code > 0x7e ? `\\${code.toString(8).padStart(3, '0')}` : c;
    })
    .join('')})`;

/** DSC comment text: printable ASCII only. */
const dscText = (text: string) => text.replace(/[^ -~]/g, '?').slice(0, 200);

/**
 * Compressed data as a PostScript array of ASCII85 strings, read back through a procedure: this
 * avoids both the 64 KB string limit and inline data the interpreter could misread.
 */
async function psData(name: string, data: Uint8Array, env: PrintEnv): Promise<string> {
  const packed = await env.deflate(data);
  const strings: string[] = [];
  for (let i = 0; i < packed.length; i += 32768)
    strings.push(ascii85(packed.subarray(i, i + 32768)));
  return `/${name} [\n${strings.join('\n')}\n] def\n/${name}i 0 def\n`;
}

const psSource = (name: string) =>
  `{ ${name}i ${name} length lt { ${name} ${name}i get /${name}i ${name}i 1 add def } { () } ifelse } /FlateDecode filter`;

/**
 * The code as an EPS file (PostScript level 3, for printers and Illustrator): paths, real
 * gradients, the logo as an image (its transparency flattened on the background) and the frame
 * text in Helvetica Bold, centered by the printer (or a sharp stencil for other scripts).
 */
export async function renderEps(
  matrix: QrMatrix,
  options: PrintOptions = {},
  env: PrintEnv = browserPrintEnv(),
): Promise<Uint8Array> {
  const { scene, images, texts, width, height, scale } = await prepare(
    drawQr(matrix, options),
    options.width,
    env,
  );
  const background = options.background === null ? '#ffffff' : (options.background ?? '#ffffff');

  const prolog: string[] = [];
  const imageNames = new Map<string, string>();
  for (const [src, image] of images) {
    const name = `qrimg${imageNames.size + 1}`;
    const { color } = splitChannels(image, background);
    prolog.push(await psData(name, color, env));
    imageNames.set(src, name);
  }
  let usesFont = false;
  let textCount = 0;

  const draw = async (items: SceneItem[]): Promise<string[]> => {
    const ops: string[] = [];
    for (const item of items) {
      switch (item.kind) {
        case 'rect':
          ops.push(
            `${rgbText(item.fill)} setrgbcolor 0 0 ${f(item.width)} ${f(item.height)} rectfill`,
          );
          break;
        case 'path': {
          const path = psPath(parsePath(item.d));
          ops.push(
            typeof item.fill === 'string'
              ? `newpath\n${path}\n${rgbText(item.fill)} setrgbcolor fill`
              : `gsave newpath\n${path}\nclip newpath\n${shadingDict(item.fill)} shfill grestore`,
          );
          break;
        }
        case 'image': {
          const image = images.get(item.src) as RasterImage;
          const name = imageNames.get(item.src) as string;
          ops.push(
            [
              `gsave ${f(item.x)} ${f(item.y)} translate ${f(item.width)} ${f(item.height)} scale`,
              `/DeviceRGB setcolorspace /${name}i 0 def`,
              `<< /ImageType 1 /Width ${image.width} /Height ${image.height} /BitsPerComponent 8`,
              `/Decode [0 1 0 1 0 1] /ImageMatrix [${image.width} 0 0 ${image.height} 0 0]`,
              `/DataSource ${psSource(name)} >> image grestore`,
            ].join('\n'),
          );
          break;
        }
        case 'text': {
          if (LATIN1.test(item.text)) {
            usesFont = true;
            ops.push(
              [
                `gsave ${f(item.x)} ${f(item.y + BASELINE * item.size)} translate 1 -1 scale`,
                `/QRFont findfont ${f(item.size)} scalefont setfont ${rgbText(item.fill)} setrgbcolor`,
                `${psString(item.text)} dup stringwidth pop 2 div neg 0 moveto show grestore`,
              ].join('\n'),
            );
            break;
          }
          const placed = texts.get(item);
          if (!placed) break;
          const name = `qrtext${++textCount}`;
          prolog.push(await psData(name, placed.bits, env));
          ops.push(
            [
              `gsave ${rgbText(item.fill)} setrgbcolor ${f(placed.x)} ${f(placed.y)} translate ${f(placed.w)} ${f(placed.h)} scale`,
              `/${name}i 0 def ${placed.width} ${placed.height} true [${placed.width} 0 0 ${placed.height} 0 0]`,
              `${psSource(name)} imagemask grestore`,
            ].join('\n'),
          );
          break;
        }
        case 'group':
          ops.push(
            `gsave ${f(item.dx)} ${f(item.dy)} translate ${f((item.scale ?? 1) * (item.flip ? -1 : 1))} dup scale`,
            ...(await draw(item.items)),
            'grestore',
          );
          break;
      }
    }
    return ops;
  };

  const body = await draw(scene.items);
  const font = usesFont
    ? '/Helvetica-Bold findfont dup length dict begin { 1 index /FID ne { def } { pop pop } ifelse } forall /Encoding ISOLatin1Encoding def currentdict end /QRFont exch definefont pop\n'
    : '';
  const eps = [
    '%!PS-Adobe-3.0 EPSF-3.0',
    `%%BoundingBox: 0 0 ${Math.ceil(width)} ${Math.ceil(height)}`,
    `%%HiResBoundingBox: 0 0 ${f(width)} ${f(height)}`,
    `%%Title: ${dscText(options.label ?? 'QR code')}`,
    '%%Creator: QRevermore',
    '%%LanguageLevel: 3',
    '%%Pages: 1',
    '%%EndComments',
    '%%BeginProlog',
    `${font}${prolog.join('')}%%EndProlog`,
    '%%Page: 1 1',
    'save',
    // Same drawing units as the SVG: modules, y pointing down from the top left.
    `0 ${f(height)} translate ${f(scale)} ${f(-scale)} scale`,
    ...body,
    'restore',
    'showpage',
    '%%EOF',
    '',
  ].join('\n');
  return latin1Bytes(eps);
}

// ----- Browser environment -----------------------------------------------------------------

async function deflateWithStreams(data: Uint8Array): Promise<Uint8Array> {
  const compressed = new Blob([data as BlobPart])
    .stream()
    .pipeThrough(new CompressionStream('deflate'));
  return new Uint8Array(await new Response(compressed).arrayBuffer());
}

/** The browser implementation: canvas for pixels and text, CompressionStream for zlib. */
export function browserPrintEnv(): PrintEnv {
  const canvas = () => {
    const element = document.createElement('canvas');
    const context = element.getContext('2d', { willReadFrequently: true });
    if (!context) throw new Error('Canvas 2D is not available.');
    return { element, context };
  };
  return {
    async decodeImage(src) {
      const image = new Image();
      image.src = src;
      await image.decode();
      // Logos are drawn at most a few centimeters wide: 1024 px is plenty for print.
      const ratio = Math.min(1, 1024 / Math.max(image.naturalWidth, image.naturalHeight));
      const width = Math.max(1, Math.round(image.naturalWidth * ratio));
      const height = Math.max(1, Math.round(image.naturalHeight * ratio));
      const { element, context } = canvas();
      element.width = width;
      element.height = height;
      context.drawImage(image, 0, 0, width, height);
      return { width, height, rgba: context.getImageData(0, 0, width, height).data };
    },
    async rasterizeText(text, pixels) {
      const font = `700 ${pixels}px ${FRAME_FONT}`;
      await document.fonts?.load(font, text).catch(() => undefined);
      const { element, context } = canvas();
      context.font = font;
      const width = Math.ceil(context.measureText(text).width + pixels);
      element.width = width;
      element.height = pixels * 2;
      context.font = font;
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillStyle = '#000';
      context.fillText(text, width / 2, pixels);
      return {
        width,
        height: pixels * 2,
        rgba: context.getImageData(0, 0, width, pixels * 2).data,
      };
    },
    deflate: deflateWithStreams,
  };
}
