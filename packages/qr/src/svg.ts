import { QrError } from './errors.ts';
import { finderOrigins, isFinderModule, type QrMatrix } from './encode.ts';

export const DEFAULT_FOREGROUND = '#111827';
export const DEFAULT_BACKGROUND = '#ffffff';
export const DEFAULT_QUIET_ZONE = 4;
export const MIN_QUIET_ZONE = 2;
export const MAX_QUIET_ZONE = 8;

export const DOT_STYLES = ['square', 'rounded', 'dots', 'classy'] as const;
export type DotStyle = (typeof DOT_STYLES)[number];

export const EYE_STYLES = ['square', 'rounded', 'circle'] as const;
export type EyeStyle = (typeof EYE_STYLES)[number];

/** Largest logo, as a share of the code's width: beyond it, error correction H can't cope. */
export const MAX_LOGO_SIZE = 0.3;
export const MIN_LOGO_SIZE = 0.1;
export const DEFAULT_LOGO_SIZE = 0.22;

export interface LogoOptions {
  /** A raster image as a base64 data URL (PNG, JPEG or WebP). */
  src: string;
  /** Width and height of the logo box, as a share of the code's width (0.1 to 0.3). */
  size?: number;
  /** Draws a background-colored plate behind the logo. */
  plate?: boolean;
}

export interface SvgOptions {
  /** Dark modules, as #rgb, #rrggbb or #rrggbbaa. */
  foreground?: string;
  /** Light modules and quiet zone; null for a transparent background. */
  background?: string | null;
  /** Finder patterns ("eyes"); the foreground color when not set. */
  eyeColor?: string;
  dotStyle?: DotStyle;
  eyeStyle?: EyeStyle;
  /** Image centered on the code; the modules under it are left out. */
  logo?: LogoOptions | null;
  /** Blank modules around the code, 2 to 8 (4 is the minimum of the standard). */
  quietZone?: number;
  /** Width and height attributes in pixels; without them the SVG fills its container. */
  size?: number;
  /** Accessible name of the image ("QR code for Wi-Fi network Home"). */
  label?: string;
  /** A colored frame around the code with a call to action under it ("Scan me"). */
  frame?: FrameOptions | null;
}

export interface FrameOptions {
  /** Call to action, up to 40 characters; an empty text draws the frame without a band. */
  text: string;
  /** Frame color; the dots' color when not set. */
  color?: string;
}

export const MAX_FRAME_TEXT = 40;

/** Fonts for the frame text: the page's own, then what every system has (Arabic included). */
const FRAME_FONT =
  "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Noto Sans Arabic', 'Geeza Pro', Arial, sans-serif";

const HEX_COLOR = /^#(?:[0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
/** Only raster data URLs: nothing in the logo can run or load anything. */
const LOGO_SRC = /^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/;

function color(value: string): string {
  if (!HEX_COLOR.test(value)) {
    throw new QrError('INVALID_COLOR', `Not a hex color: ${value}`);
  }
  return value.toLowerCase();
}

const escapeXml = (value: string): string =>
  value.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c] ?? c,
  );

export function clampQuietZone(value: number | undefined): number {
  if (value === undefined || !Number.isFinite(value)) return DEFAULT_QUIET_ZONE;
  return Math.min(MAX_QUIET_ZONE, Math.max(MIN_QUIET_ZONE, Math.round(value)));
}

export function clampLogoSize(value: number | undefined): number {
  if (value === undefined || !Number.isFinite(value)) return DEFAULT_LOGO_SIZE;
  return Math.min(MAX_LOGO_SIZE, Math.max(MIN_LOGO_SIZE, value));
}

/** Rounds to 3 decimals and drops trailing zeros, to keep paths short. */
const n = (value: number): string => String(Math.round(value * 1000) / 1000);

/** A unit square at (x, y) with each corner rounded by its own radius (0 = sharp). */
function square(x: number, y: number, tl: number, tr: number, br: number, bl: number): string {
  const arc = (r: number, dx: number, dy: number) =>
    r ? `a${n(r)} ${n(r)} 0 0 1 ${n(dx)} ${n(dy)}` : '';
  return (
    `M${n(x + tl)} ${n(y)}h${n(1 - tl - tr)}${arc(tr, tr, tr)}` +
    `v${n(1 - tr - br)}${arc(br, -br, br)}` +
    `h${n(-(1 - br - bl))}${arc(bl, -bl, -bl)}` +
    `v${n(-(1 - bl - tl))}${arc(tl, tl, -tl)}z`
  );
}

const circle = (cx: number, cy: number, r: number): string =>
  `M${n(cx - r)} ${n(cy)}a${n(r)} ${n(r)} 0 1 0 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-2 * r)} 0z`;

/** A rounded rectangle; `reverse` draws it counter-clockwise (to cut a hole with nonzero fill). */
function roundedRect(x: number, y: number, w: number, h: number, r: number, reverse = false) {
  if (!r)
    return reverse
      ? `M${n(x)} ${n(y)}v${n(h)}h${n(w)}v${n(-h)}z`
      : `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}z`;
  const a = (dx: number, dy: number) => `a${n(r)} ${n(r)} 0 0 ${reverse ? 0 : 1} ${n(dx)} ${n(dy)}`;
  return reverse
    ? `M${n(x + r)} ${n(y)}${a(-r, r)}v${n(h - 2 * r)}${a(r, r)}h${n(w - 2 * r)}${a(r, -r)}v${n(-(h - 2 * r))}${a(-r, -r)}z`
    : `M${n(x + r)} ${n(y)}h${n(w - 2 * r)}${a(r, r)}v${n(h - 2 * r)}${a(-r, r)}h${n(-(w - 2 * r))}${a(-r, -r)}v${n(-(h - 2 * r))}${a(r, -r)}z`;
}

/** The ring and the pupil of one finder pattern whose top-left corner is (x, y). */
function eye(style: EyeStyle, x: number, y: number): { ring: string; pupil: string } {
  switch (style) {
    case 'square':
      return {
        ring: roundedRect(x, y, 7, 7, 0) + roundedRect(x + 1, y + 1, 5, 5, 0, true),
        pupil: roundedRect(x + 2, y + 2, 3, 3, 0),
      };
    case 'rounded':
      return {
        ring: roundedRect(x, y, 7, 7, 2.2) + roundedRect(x + 1, y + 1, 5, 5, 1.4, true),
        pupil: roundedRect(x + 2, y + 2, 3, 3, 0.9),
      };
    case 'circle':
      return {
        ring:
          circle(x + 3.5, y + 3.5, 3.5) +
          `M${n(x + 1)} ${n(y + 3.5)}a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0z`,
        pupil: circle(x + 3.5, y + 3.5, 1.5),
      };
  }
}

/** Box of the logo in module coordinates, or null when there is none. */
function logoBox(size: number, logo: LogoOptions | null | undefined) {
  if (!logo) return null;
  if (!LOGO_SRC.test(logo.src))
    throw new QrError('INVALID_LOGO', 'The logo must be a PNG, JPEG or WebP data URL.');
  const side = clampLogoSize(logo.size) * size;
  const start = (size - side) / 2;
  return { x: start, y: start, side, src: logo.src, plate: logo.plate ?? true };
}

/**
 * The code as a standalone SVG document. Data modules form one path in the chosen dot style,
 * the finder patterns ("eyes") are drawn apart so they can take their own shape and color, and
 * the modules under a logo are left out (error correction rebuilds them).
 */
export function renderSvg(matrix: QrMatrix, options: SvgOptions = {}): string {
  const foreground = color(options.foreground ?? DEFAULT_FOREGROUND);
  const background =
    options.background === null ? null : color(options.background ?? DEFAULT_BACKGROUND);
  const eyeColor = color(options.eyeColor ?? foreground);
  const dotStyle = options.dotStyle ?? 'square';
  const eyeStyle = options.eyeStyle ?? 'square';
  const quiet = clampQuietZone(options.quietZone);
  const { size, modules } = matrix;
  const total = size + quiet * 2;
  const logo = logoBox(size, options.logo);
  // The plate (or the logo) covers these modules, with half a module of margin.
  const margin = logo?.plate ? 0.5 : 0;
  const covered = (x: number, y: number) =>
    logo !== null &&
    x + 1 > logo.x - margin &&
    x < logo.x + logo.side + margin &&
    y + 1 > logo.y - margin &&
    y < logo.y + logo.side + margin;

  const dark = (x: number, y: number) =>
    x >= 0 &&
    y >= 0 &&
    x < size &&
    y < size &&
    Boolean(modules[y]?.[x]) &&
    !isFinderModule(size, x, y) &&
    !covered(x, y);

  let data = '';
  for (let y = 0; y < size; y++) {
    if (dotStyle === 'square') {
      // Horizontal runs: one rectangle for consecutive modules.
      let x = 0;
      while (x < size) {
        if (!dark(x, y)) {
          x++;
          continue;
        }
        const start = x;
        while (x < size && dark(x, y)) x++;
        data += `M${start + quiet} ${y + quiet}h${x - start}v1h-${x - start}z`;
      }
      continue;
    }
    for (let x = 0; x < size; x++) {
      if (!dark(x, y)) continue;
      const px = x + quiet;
      const py = y + quiet;
      // Dots, except on the timing and alignment patterns: readers measure the grid with
      // them, and round dots there throw some of them off.
      if (dotStyle === 'dots' && !matrix.pattern[y]?.[x]) {
        data += circle(px + 0.5, py + 0.5, 0.5);
        continue;
      }
      // A corner is rounded only where both neighbors on its sides are light, so touching
      // modules merge into smooth shapes.
      const up = dark(x, y - 1);
      const down = dark(x, y + 1);
      const left = dark(x - 1, y);
      const right = dark(x + 1, y);
      const r = 0.5;
      if (dotStyle === 'rounded' || dotStyle === 'dots') {
        data += square(
          px,
          py,
          !up && !left ? r : 0,
          !up && !right ? r : 0,
          !down && !right ? r : 0,
          !down && !left ? r : 0,
        );
      } else {
        // classy: leaf shapes, only the top-left and bottom-right corners round.
        data += square(px, py, !up && !left ? r : 0, 0, !down && !right ? r : 0, 0);
      }
    }
  }

  let rings = '';
  let pupils = '';
  for (const [ox, oy] of finderOrigins(size)) {
    const { ring, pupil } = eye(eyeStyle, ox + quiet, oy + quiet);
    rings += ring;
    pupils += pupil;
  }

  let logoSvg = '';
  if (logo) {
    const x = logo.x + quiet;
    const y = logo.y + quiet;
    if (logo.plate) {
      logoSvg += `<path fill="${background ?? '#ffffff'}" d="${roundedRect(x - margin, y - margin, logo.side + 2 * margin, logo.side + 2 * margin, Math.min(1.5, logo.side / 6))}"/>`;
    }
    // A little inner padding on the plate so the image doesn't touch the modules.
    const inset = logo.plate ? logo.side * 0.08 : 0;
    logoSvg += `<image href="${logo.src}" x="${n(x + inset)}" y="${n(y + inset)}" width="${n(logo.side - 2 * inset)}" height="${n(logo.side - 2 * inset)}" preserveAspectRatio="xMidYMid meet"/>`;
  }

  const code = [
    background ? `<rect width="${total}" height="${total}" fill="${background}"/>` : '',
    data ? `<path fill="${foreground}" d="${data}"/>` : '',
    `<path fill="${eyeColor}" d="${rings}${pupils}"/>`,
    logoSvg,
  ].join('');

  let width = total;
  let height = total;
  let body = code;
  if (options.frame) {
    const text = options.frame.text.trim().slice(0, MAX_FRAME_TEXT);
    const frameColor = color(options.frame.color ?? foreground);
    const border = 1.5;
    const band = text ? Math.max(5, total * 0.2) : 0;
    width = total + border * 2;
    height = total + border * 2 + band;
    // The code sits on a light card inside the frame, even with a transparent background.
    const card = background ?? '#ffffff';
    // About 0.58 em per character: shrink long texts so they fit on one line.
    const fontSize = Math.min(band * 0.46, (width * 0.88) / (Math.max(1, [...text].length) * 0.58));
    body = [
      `<path fill="${frameColor}" d="${roundedRect(0, 0, width, height, 2.5)}"/>`,
      `<path fill="${card}" d="${roundedRect(border, border, total, total, 1.5)}"/>`,
      `<g transform="translate(${border} ${border})">${code.replace(/^<rect[^>]*\/>/, '')}</g>`,
      text
        ? `<text x="${n(width / 2)}" y="${n(total + border * 2 + band / 2 - border / 2)}" fill="${card}" font-family="${FRAME_FONT}" font-size="${n(fontSize)}" font-weight="700" text-anchor="middle" dominant-baseline="central">${escapeXml(text)}</text>`
        : '',
    ].join('');
  }

  const pixels = options.size !== undefined ? Math.round(options.size) : null;
  const dimensions = pixels
    ? ` width="${pixels}" height="${Math.round((pixels * height) / width)}"`
    : '';
  const label = options.label ? escapeXml(options.label) : '';
  const rendering =
    dotStyle === 'square' && eyeStyle === 'square' ? 'crispEdges' : 'geometricPrecision';
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(width)} ${n(height)}"${dimensions}`,
    label ? ` role="img" aria-label="${label}"` : '',
    ` shape-rendering="${rendering}">`,
    label ? `<title>${label}</title>` : '',
    body,
    '</svg>',
  ].join('');
}
