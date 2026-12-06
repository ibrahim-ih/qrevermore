import { encodeMatrix, type QrMatrix, renderSvg, type SvgOptions } from '@qrevermore/qr';

/**
 * A simulated field test: the code is read again after what happens to printed codes. Each
 * trial degrades the picture on the device, then decodes it like a phone camera would.
 */
export const TRIALS = ['small', 'blur', 'dim', 'damage'] as const;
export type Trial = (typeof TRIALS)[number];

/** RGBA pixels, 4 bytes per pixel, rows from the top. */
export interface Raster {
  width: number;
  height: number;
  data: Uint8ClampedArray;
}

export interface RobustnessEnv {
  /** Draws the SVG `width` pixels wide on white. */
  rasterize: (svg: string, width: number) => Promise<Raster>;
  /** Reads a code in the pixels, or null. */
  decode: (raster: Raster) => string | null;
}

export type RobustnessReport = Record<Trial, boolean>;

/** Pixels the code is drawn at for the trials that don't change its size. */
const SIZE = 480;

/** Horizontal then vertical box blur of `radius` pixels (a fair stand-in for a soft focus). */
export function blur(raster: Raster, radius: number): Raster {
  const { width, height } = raster;
  const pass = (src: Uint8ClampedArray, horizontal: boolean) => {
    const out = new Uint8ClampedArray(src.length);
    const lines = horizontal ? height : width;
    const length = horizontal ? width : height;
    for (let line = 0; line < lines; line++) {
      for (let c = 0; c < 4; c++) {
        let sum = 0;
        let count = 0;
        const at = (i: number) => (horizontal ? line * width + i : i * width + line) * 4 + c;
        for (let i = 0; i < Math.min(radius, length); i++) {
          sum += src[at(i)] as number;
          count++;
        }
        for (let i = 0; i < length; i++) {
          const add = i + radius;
          const remove = i - radius - 1;
          if (add < length) {
            sum += src[at(add)] as number;
            count++;
          }
          if (remove >= 0) {
            sum -= src[at(remove)] as number;
            count--;
          }
          out[at(i)] = sum / count;
        }
      }
    }
    return out;
  };
  return { width, height, data: pass(pass(raster.data, true), false) };
}

/** Dim light and a glossy surface: contrast down to 40 %, everything darker. */
export function dim(raster: Raster): Raster {
  const data = new Uint8ClampedArray(raster.data);
  for (let i = 0; i < data.length; i += 4) {
    for (let c = 0; c < 3; c++) data[i + c] = 70 + ((data[i + c] as number) - 128) * 0.4;
  }
  return { ...raster, data };
}

/** A white patch (sticker, scratch, reflection) over part of the code. */
export function damage(
  raster: Raster,
  box: { x: number; y: number; width: number; height: number },
): Raster {
  const data = new Uint8ClampedArray(raster.data);
  for (let y = Math.round(box.y); y < Math.round(box.y + box.height); y++) {
    for (let x = Math.round(box.x); x < Math.round(box.x + box.width); x++) {
      data.fill(255, (y * raster.width + x) * 4, (y * raster.width + x) * 4 + 3);
    }
  }
  return { ...raster, data };
}

/**
 * Runs the trials on the code alone (no frame or caption: they don't change how it reads).
 * `small` draws it at 2 pixels per module, as from far away; `blur` softens it by half a module;
 * `dim` lowers the contrast; `damage` covers a fifth of its width near the bottom.
 */
export async function testRobustness(
  matrix: QrMatrix,
  payload: string,
  options: SvgOptions,
  env: RobustnessEnv,
): Promise<RobustnessReport> {
  const svg = renderSvg(matrix, { ...options, frame: null, caption: null, size: undefined });
  const quiet = options.quietZone ?? 4;
  const modules = matrix.size + 2 * quiet;
  const reads = (raster: Raster) => env.decode(raster) === payload;

  const full = await env.rasterize(svg, SIZE);
  const unit = SIZE / modules;
  const side = matrix.size * unit;
  const start = quiet * unit;
  return {
    small: reads(await env.rasterize(svg, modules * 2)),
    blur: reads(blur(full, Math.max(1, Math.round(unit * 0.5)))),
    dim: reads(dim(full)),
    damage: reads(
      damage(full, {
        x: start + side * 0.4,
        y: start + side * 0.7,
        width: side * 0.2,
        height: side * 0.2,
      }),
    ),
  };
}

/** Number of trials passed, for the verdict. */
export const score = (report: RobustnessReport) => TRIALS.filter((trial) => report[trial]).length;

/** Query parameters that only track a campaign or a click: the page is the same without them. */
const TRACKING =
  /^(?:utm_[a-z_]+|fbclid|gclid|gbraid|wbraid|dclid|msclkid|yclid|mc_cid|mc_eid|igshid|si|_hsenc|_hsmi|mkt_tok|ref_src)$/i;

/**
 * The link without its tracking parameters, written the way it was typed (with or without its
 * scheme), or null when there are none. Fewer characters make a smaller, easier code.
 */
export function stripTracking(input: string): string | null {
  const typed = input.trim();
  const scheme = /^https?:\/\//i.test(typed);
  let url: URL;
  try {
    url = new URL(scheme ? typed : `https://${typed}`);
  } catch {
    return null;
  }
  const keys = [...url.searchParams.keys()];
  if (!keys.some((key) => TRACKING.test(key))) return null;
  for (const key of keys) if (TRACKING.test(key)) url.searchParams.delete(key);
  let out = url.toString();
  if (!url.search) out = out.replace(/\?$/, '');
  if (!scheme) out = out.replace(/^https:\/\//, '');
  // Keep a bare domain bare: URL() adds a slash after it.
  if (!/\/$/.test(typed.split(/[?#]/)[0] ?? '') && url.pathname === '/')
    out = out.replace(/\/(?=[?#]|$)/, '');
  return out;
}

/** Modules across the code for a payload: fewer means bigger dots at the same print size. */
export const modulesFor = (payload: string, errorCorrection: QrMatrix['errorCorrection']) =>
  encodeMatrix(payload, { errorCorrection }).size;
