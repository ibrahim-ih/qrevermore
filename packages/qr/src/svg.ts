import { QrError } from './errors.ts';
import { finderOrigins, isFinderModule, type QrMatrix } from './encode.ts';

export const DEFAULT_FOREGROUND = '#111827';
export const DEFAULT_BACKGROUND = '#ffffff';
export const DEFAULT_QUIET_ZONE = 4;
export const MIN_QUIET_ZONE = 2;
export const MAX_QUIET_ZONE = 8;

export const DOT_STYLES = [
  'square',
  'rounded',
  'dots',
  'classy',
  'diamond',
  'vertical',
  'horizontal',
] as const;
export type DotStyle = (typeof DOT_STYLES)[number];

/** Shapes of the eyes; the ring and the pupil each take one. */
export const EYE_STYLES = ['square', 'rounded', 'circle', 'leaf'] as const;
export type EyeStyle = (typeof EYE_STYLES)[number];

export const GRADIENT_TYPES = ['linear', 'radial'] as const;
export type GradientType = (typeof GRADIENT_TYPES)[number];

/** Directions offered for a linear gradient, in degrees: 0 runs left to right, 90 top to bottom. */
export const GRADIENT_ANGLES = [0, 45, 90, 135] as const;
export type GradientAngle = (typeof GRADIENT_ANGLES)[number];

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

export interface GradientOptions {
  type: GradientType;
  /** Second color: the dots go from the foreground color to this one. */
  color: string;
  /** Direction of a linear gradient in degrees (0 = left to right); ignored when radial. */
  angle?: number;
}

export interface SvgOptions {
  /** Dark modules, as #rgb, #rrggbb or #rrggbbaa. */
  foreground?: string;
  /** Light modules and quiet zone; null for a transparent background. */
  background?: string | null;
  /** Optional gradient on the dark modules, from `foreground` to its own color. */
  gradient?: GradientOptions | null;
  /** Outer ring of the finder patterns ("eyes"); the foreground color when not set. */
  eyeColor?: string;
  /** Center of the eyes; the ring's color when not set. */
  eyeInnerColor?: string;
  dotStyle?: DotStyle;
  /** Shape of the eyes' outer ring. */
  eyeStyle?: EyeStyle;
  /** Shape of the eyes' center; the ring's shape when not set. */
  eyeInnerStyle?: EyeStyle;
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
  /**
   * A line of text under the code, such as the link it opens, for people who can't scan it.
   * Up to 80 characters; empty or null draws nothing.
   */
  caption?: string | null;
}

export interface FrameOptions {
  /** Call to action, up to 40 characters; an empty text draws the frame without a band. */
  text: string;
  /** Frame color; the dots' color when not set. */
  color?: string;
}

export const MAX_FRAME_TEXT = 40;
export const MAX_CAPTION = 80;

/** Fonts for the frame text: the page's own, then what every system has (Arabic included). */
export const FRAME_FONT =
  "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Noto Sans Arabic', 'Geeza Pro', Arial, sans-serif";

/** A flat color or a two-stop gradient, in the drawing's coordinates. */
export type Paint =
  | string
  | { kind: 'linear'; x1: number; y1: number; x2: number; y2: number; stops: [string, string] }
  | { kind: 'radial'; cx: number; cy: number; r: number; stops: [string, string] };

/**
 * What the code is made of, independent of the output format: SVG, PDF and EPS are all written
 * from it. Coordinates are in modules, y pointing down.
 */
export type SceneItem =
  | { kind: 'path'; d: string; fill: Paint }
  /** The background, from (0, 0). */
  | { kind: 'rect'; width: number; height: number; fill: string }
  | { kind: 'image'; x: number; y: number; width: number; height: number; src: string }
  /** One line of bold text, centered on (x, y) both ways. */
  | { kind: 'text'; x: number; y: number; size: number; text: string; fill: string }
  /** Items moved by (dx, dy), scaled by `scale` (1) and turned upside down when `flip`. */
  | { kind: 'group'; dx: number; dy: number; scale?: number; flip?: boolean; items: SceneItem[] };

export interface Scene {
  width: number;
  height: number;
  items: SceneItem[];
  /** True when every edge is straight: renderers may turn off anti-aliasing. */
  crisp: boolean;
}

const HEX_COLOR = /^#(?:[0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
/** Only raster data URLs: nothing in the logo can run or load anything. */
const LOGO_SRC = /^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/;

function color(value: string): string {
  if (!HEX_COLOR.test(value)) {
    throw new QrError('INVALID_COLOR', `Not a hex color: ${value}`);
  }
  return value.toLowerCase();
}

export const escapeXml = (value: string): string =>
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
export const n = (value: number): string => String(Math.round(value * 1000) / 1000);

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

/** A w × h rectangle at (x, y) with its own radius per corner: top-left, top-right, bottom-right, bottom-left. */
function rect4(x: number, y: number, w: number, h: number, [tl, tr, br, bl]: number[]): string {
  const arc = (r: number, dx: number, dy: number) =>
    r ? `a${n(r)} ${n(r)} 0 0 1 ${n(dx)} ${n(dy)}` : '';
  const [a = 0, b = 0, c = 0, d = 0] = [tl, tr, br, bl];
  return (
    `M${n(x + a)} ${n(y)}h${n(w - a - b)}${arc(b, b, b)}` +
    `v${n(h - b - c)}${arc(c, -c, c)}` +
    `h${n(-(w - c - d))}${arc(d, -d, -d)}` +
    `v${n(-(h - d - a))}${arc(a, a, -a)}z`
  );
}

const circle = (cx: number, cy: number, r: number): string =>
  `M${n(cx - r)} ${n(cy)}a${n(r)} ${n(r)} 0 1 0 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-2 * r)} 0z`;

/** A circle drawn the other way round, to cut a hole with the nonzero fill rule. */
const circleReversed = (cx: number, cy: number, r: number): string =>
  `M${n(cx - r)} ${n(cy)}a${n(r)} ${n(r)} 0 1 1 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 1 ${n(-2 * r)} 0z`;

/** A rounded rectangle; `reverse` draws it counter-clockwise (to cut a hole with nonzero fill). */
export function roundedRect(
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  reverse = false,
) {
  if (!r)
    return reverse
      ? `M${n(x)} ${n(y)}v${n(h)}h${n(w)}v${n(-h)}z`
      : `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}z`;
  const a = (dx: number, dy: number) => `a${n(r)} ${n(r)} 0 0 ${reverse ? 0 : 1} ${n(dx)} ${n(dy)}`;
  return reverse
    ? `M${n(x + r)} ${n(y)}${a(-r, r)}v${n(h - 2 * r)}${a(r, r)}h${n(w - 2 * r)}${a(r, -r)}v${n(-(h - 2 * r))}${a(-r, -r)}z`
    : `M${n(x + r)} ${n(y)}h${n(w - 2 * r)}${a(r, r)}v${n(h - 2 * r)}${a(-r, r)}h${n(-(w - 2 * r))}${a(-r, -r)}v${n(-(h - 2 * r))}${a(r, -r)}z`;
}

/**
 * A rectangle whose top-left and bottom-right corners are rounded by `r` and the two others are
 * sharp: a leaf. `reverse` draws it counter-clockwise, to cut a hole with the nonzero fill rule.
 */
function leafRect(x: number, y: number, w: number, h: number, r: number, reverse = false) {
  if (reverse) {
    return `M${n(x + r)} ${n(y)}a${n(r)} ${n(r)} 0 0 0 ${n(-r)} ${n(r)}v${n(h - r)}h${n(w - r)}a${n(r)} ${n(r)} 0 0 0 ${n(r)} ${n(-r)}v${n(-(h - r))}z`;
  }
  return `M${n(x + r)} ${n(y)}h${n(w - r)}v${n(h - r)}a${n(r)} ${n(r)} 0 0 1 ${n(-r)} ${n(r)}h${n(-(w - r))}v${n(-(h - r))}a${n(r)} ${n(r)} 0 0 1 ${n(r)} ${n(-r)}z`;
}

/** The outer ring (7 × 7, one module thick) of a finder pattern whose top-left corner is (x, y). */
function eyeRing(style: EyeStyle, x: number, y: number): string {
  switch (style) {
    case 'leaf':
      return leafRect(x, y, 7, 7, 2.5) + leafRect(x + 1, y + 1, 5, 5, 1.5, true);
    case 'square':
      return roundedRect(x, y, 7, 7, 0) + roundedRect(x + 1, y + 1, 5, 5, 0, true);
    case 'rounded':
      return roundedRect(x, y, 7, 7, 2.2) + roundedRect(x + 1, y + 1, 5, 5, 1.4, true);
    case 'circle':
      return circle(x + 3.5, y + 3.5, 3.5) + circleReversed(x + 3.5, y + 3.5, 2.5);
  }
}

/**
 * The 3 × 3 center of a finder pattern whose top-left corner is (x, y). Readers also check the
 * 1:1:3:1:1 proportions along the diagonals: in a square ring, a round center is drawn a little
 * larger, and in a round ring a square center gets softer corners, so those proportions hold.
 */
function eyePupil(style: EyeStyle, ring: EyeStyle, x: number, y: number): string {
  switch (style) {
    case 'square':
      return roundedRect(x + 2, y + 2, 3, 3, ring === 'circle' ? 0.6 : 0);
    case 'rounded':
      return roundedRect(x + 2, y + 2, 3, 3, 0.9);
    case 'leaf':
      return leafRect(x + 2, y + 2, 3, 3, 0.9);
    case 'circle':
      return ring === 'square' ? circle(x + 3.5, y + 3.5, 1.8) : circle(x + 3.5, y + 3.5, 1.5);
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
 * The dots' paint: a flat color, or a gradient spread over the code (quiet zone left out) so the
 * whole code reads as one shape.
 */
function dotPaint(
  foreground: string,
  gradient: GradientOptions | null | undefined,
  origin: number,
  size: number,
): Paint {
  if (!gradient) return foreground;
  const stops: [string, string] = [foreground, color(gradient.color)];
  const c = origin + size / 2;
  if (gradient.type === 'radial') {
    // From the center to the corners.
    return { kind: 'radial', cx: c, cy: c, r: (size / 2) * Math.SQRT2, stops };
  }
  const angle =
    ((Number.isFinite(gradient.angle) ? (gradient.angle as number) : 0) * Math.PI) / 180;
  const dx = Math.cos(angle);
  const dy = Math.sin(angle);
  // Half the length of the square's projection on the direction: the gradient ends on its corners.
  const half = (size / 2) * (Math.abs(dx) + Math.abs(dy));
  return {
    kind: 'linear',
    x1: c - dx * half,
    y1: c - dy * half,
    x2: c + dx * half,
    y2: c + dy * half,
    stops,
  };
}

/**
 * The code as a scene. Data modules form one path in the chosen dot style, the finder patterns
 * ("eyes") are drawn apart, ring and center, so each can take its own shape and color, and the
 * modules under a logo are left out (error correction rebuilds them).
 */
export function drawQr(matrix: QrMatrix, options: SvgOptions = {}): Scene {
  const foreground = color(options.foreground ?? DEFAULT_FOREGROUND);
  const background =
    options.background === null ? null : color(options.background ?? DEFAULT_BACKGROUND);
  const eyeColor = color(options.eyeColor ?? foreground);
  const eyeInnerColor = color(options.eyeInnerColor ?? eyeColor);
  const dotStyle = options.dotStyle ?? 'square';
  const eyeStyle = options.eyeStyle ?? 'square';
  const eyeInnerStyle = options.eyeInnerStyle ?? eyeStyle;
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
      const free = !matrix.pattern[y]?.[x];
      if (dotStyle === 'dots' && free) {
        data += circle(px + 0.5, py + 0.5, 0.5);
        continue;
      }
      if (dotStyle === 'diamond' && free) {
        data += `M${n(px + 0.5)} ${n(py - 0.1)}l0.6 0.6l-0.6 0.6l-0.6 -0.6z`;
        continue;
      }
      // A corner is rounded only where both neighbors on its sides are light, so touching
      // modules merge into smooth shapes.
      const up = dark(x, y - 1);
      const down = dark(x, y + 1);
      const left = dark(x - 1, y);
      const right = dark(x + 1, y);
      const r = 0.5;
      if ((dotStyle === 'vertical' || dotStyle === 'horizontal') && free) {
        // Bars: modules merge with their neighbors along one axis and are thinner across it.
        const along = dotStyle === 'vertical';
        const before = along ? up : left;
        const after = along ? down : right;
        const inset = 0.07;
        const round = 0.5 - inset;
        const [x0, y0, w, h] = along
          ? [px + inset, py, 1 - 2 * inset, 1]
          : [px, py + inset, 1, 1 - 2 * inset];
        data += rect4(
          x0,
          y0,
          w,
          h,
          along
            ? [before ? 0 : round, before ? 0 : round, after ? 0 : round, after ? 0 : round]
            : [before ? 0 : round, after ? 0 : round, after ? 0 : round, before ? 0 : round],
        );
        continue;
      }
      if (dotStyle !== 'classy') {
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
    rings += eyeRing(eyeStyle, ox + quiet, oy + quiet);
    pupils += eyePupil(eyeInnerStyle, eyeStyle, ox + quiet, oy + quiet);
  }

  const code: SceneItem[] = [];
  if (data)
    code.push({ kind: 'path', d: data, fill: dotPaint(foreground, options.gradient, quiet, size) });
  if (eyeInnerColor === eyeColor) {
    code.push({ kind: 'path', d: rings + pupils, fill: eyeColor });
  } else {
    code.push(
      { kind: 'path', d: rings, fill: eyeColor },
      { kind: 'path', d: pupils, fill: eyeInnerColor },
    );
  }

  if (logo) {
    const x = logo.x + quiet;
    const y = logo.y + quiet;
    if (logo.plate) {
      code.push({
        kind: 'path',
        d: roundedRect(
          x - margin,
          y - margin,
          logo.side + 2 * margin,
          logo.side + 2 * margin,
          Math.min(1.5, logo.side / 6),
        ),
        fill: background ?? '#ffffff',
      });
    }
    // A little inner padding on the plate so the image doesn't touch the modules.
    const inset = logo.plate ? logo.side * 0.08 : 0;
    code.push({
      kind: 'image',
      x: x + inset,
      y: y + inset,
      width: logo.side - 2 * inset,
      height: logo.side - 2 * inset,
      src: logo.src,
    });
  }

  const crisp = dotStyle === 'square' && eyeStyle === 'square' && eyeInnerStyle === 'square';

  // The caption sits under the code, in the lower part of the quiet zone and a band below it:
  // about three modules stay blank between the code and the text.
  const caption = (options.caption ?? '').replace(/\s+/g, ' ').trim().slice(0, MAX_CAPTION);
  const captionBand = caption ? Math.max(3, total * 0.1) : 0;
  const codeHeight = total + captionBand;
  if (caption) {
    code.push({
      kind: 'text',
      x: total / 2,
      y: total + captionBand / 2 - Math.min(quiet, 4) * 0.4,
      size: Math.min(captionBand * 0.55, (total * 0.9) / (Math.max(1, [...caption].length) * 0.58)),
      text: caption,
      fill: foreground,
    });
  }

  if (!options.frame) {
    const items: SceneItem[] = background
      ? [{ kind: 'rect', width: total, height: codeHeight, fill: background }, ...code]
      : code;
    return { width: total, height: codeHeight, items, crisp };
  }

  const text = options.frame.text.trim().slice(0, MAX_FRAME_TEXT);
  const frameColor = color(options.frame.color ?? foreground);
  const border = 1.5;
  const band = text ? Math.max(5, total * 0.2) : 0;
  const width = total + border * 2;
  const height = codeHeight + border * 2 + band;
  // The code sits on a light card inside the frame, even with a transparent background.
  const card = background ?? '#ffffff';
  // About 0.58 em per character: shrink long texts so they fit on one line.
  const fontSize = Math.min(band * 0.46, (width * 0.88) / (Math.max(1, [...text].length) * 0.58));
  const items: SceneItem[] = [
    { kind: 'path', d: roundedRect(0, 0, width, height, 2.5), fill: frameColor },
    { kind: 'path', d: roundedRect(border, border, total, codeHeight, 1.5), fill: card },
    { kind: 'group', dx: border, dy: border, items: code },
  ];
  if (text) {
    items.push({
      kind: 'text',
      x: width / 2,
      y: codeHeight + border * 2 + band / 2 - border / 2,
      size: fontSize,
      text,
      fill: card,
    });
  }
  return { width, height, items, crisp };
}

/** The SVG transform of a group: its translation, then its scale and half turn. */
function groupTransform(item: Extract<SceneItem, { kind: 'group' }>): string {
  const s = (item.scale ?? 1) * (item.flip ? -1 : 1);
  return s === 1
    ? `translate(${n(item.dx)} ${n(item.dy)})`
    : `matrix(${n(s)} 0 0 ${n(s)} ${n(item.dx)} ${n(item.dy)})`;
}

/** Writes a paint as a fill attribute, adding its gradient definition to `defs` when needed. */
function svgFill(paint: Paint, defs: string[]): string {
  if (typeof paint === 'string') return paint;
  const id = `qr-gradient-${defs.length + 1}`;
  const stops = `<stop offset="0" stop-color="${paint.stops[0]}"/><stop offset="1" stop-color="${paint.stops[1]}"/>`;
  defs.push(
    paint.kind === 'linear'
      ? `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${n(paint.x1)}" y1="${n(paint.y1)}" x2="${n(paint.x2)}" y2="${n(paint.y2)}">${stops}</linearGradient>`
      : `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${n(paint.cx)}" cy="${n(paint.cy)}" r="${n(paint.r)}">${stops}</radialGradient>`,
  );
  return `url(#${id})`;
}

function svgItems(items: SceneItem[], defs: string[]): string {
  return items
    .map((item) => {
      switch (item.kind) {
        case 'path':
          return `<path fill="${svgFill(item.fill, defs)}" d="${item.d}"/>`;
        case 'rect':
          return `<rect width="${n(item.width)}" height="${n(item.height)}" fill="${item.fill}"/>`;
        case 'image':
          return `<image href="${item.src}" x="${n(item.x)}" y="${n(item.y)}" width="${n(item.width)}" height="${n(item.height)}" preserveAspectRatio="xMidYMid meet"/>`;
        case 'text':
          return `<text x="${n(item.x)}" y="${n(item.y)}" fill="${item.fill}" font-family="${FRAME_FONT}" font-size="${n(item.size)}" font-weight="700" text-anchor="middle" dominant-baseline="central">${escapeXml(item.text)}</text>`;
        case 'group':
          return `<g transform="${groupTransform(item)}">${svgItems(item.items, defs)}</g>`;
      }
    })
    .join('');
}

/** The code as a standalone SVG document. */
export function renderSvg(matrix: QrMatrix, options: SvgOptions = {}): string {
  return sceneToSvg(drawQr(matrix, options), options);
}

/** Any scene (a code, a printable kit) as a standalone SVG document. */
export function sceneToSvg(scene: Scene, options: Pick<SvgOptions, 'size' | 'label'> = {}): string {
  const { width, height, items, crisp } = scene;
  const defs: string[] = [];
  const body = svgItems(items, defs);
  const pixels = options.size !== undefined ? Math.round(options.size) : null;
  const dimensions = pixels
    ? ` width="${pixels}" height="${Math.round((pixels * height) / width)}"`
    : '';
  const label = options.label ? escapeXml(options.label) : '';
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(width)} ${n(height)}"${dimensions}`,
    label ? ` role="img" aria-label="${label}"` : '',
    ` shape-rendering="${crisp ? 'crispEdges' : 'geometricPrecision'}">`,
    label ? `<title>${label}</title>` : '',
    defs.length ? `<defs>${defs.join('')}</defs>` : '',
    body,
    '</svg>',
  ].join('');
}
