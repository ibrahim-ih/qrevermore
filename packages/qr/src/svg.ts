import { QrError } from './errors.ts';
import { finderOrigins, isFinderModule, type QrMatrix } from './encode.ts';

export const DEFAULT_FOREGROUND = '#111827';
export const DEFAULT_BACKGROUND = '#ffffff';
export const DEFAULT_QUIET_ZONE = 4;
export const MIN_QUIET_ZONE = 2;
export const MAX_QUIET_ZONE = 8;

export interface SvgOptions {
  /** Dark modules, as #rgb, #rrggbb or #rrggbbaa. */
  foreground?: string;
  /** Light modules and quiet zone; null for a transparent background. */
  background?: string | null;
  /** Finder patterns ("eyes"); the foreground color when not set. */
  eyeColor?: string;
  /** Blank modules around the code, 2 to 8 (4 is the minimum of the standard). */
  quietZone?: number;
  /** Width and height attributes in pixels; without them the SVG fills its container. */
  size?: number;
  /** Accessible name of the image ("QR code for Wi-Fi network Home"). */
  label?: string;
}

const HEX_COLOR = /^#(?:[0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i;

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

/**
 * The code as a standalone SVG document. Data modules are merged into horizontal runs (one path),
 * and the finder patterns are drawn apart so they can take their own color.
 */
export function renderSvg(matrix: QrMatrix, options: SvgOptions = {}): string {
  const foreground = color(options.foreground ?? DEFAULT_FOREGROUND);
  const background =
    options.background === null ? null : color(options.background ?? DEFAULT_BACKGROUND);
  const eyeColor = color(options.eyeColor ?? foreground);
  const quiet = clampQuietZone(options.quietZone);
  const { size, modules } = matrix;
  const total = size + quiet * 2;

  let data = '';
  for (let y = 0; y < size; y++) {
    const row = modules[y] ?? [];
    let x = 0;
    while (x < size) {
      if (!row[x] || isFinderModule(size, x, y)) {
        x++;
        continue;
      }
      const start = x;
      while (x < size && row[x] && !isFinderModule(size, x, y)) x++;
      data += `M${start + quiet} ${y + quiet}h${x - start}v1h-${x - start}z`;
    }
  }

  let eyes = '';
  for (const [ox, oy] of finderOrigins(size)) {
    const x = ox + quiet;
    const y = oy + quiet;
    // Outer 7 × 7 ring (inner square drawn counter-clockwise to cut the hole), then the 3 × 3 pupil.
    eyes += `M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z`;
  }

  const dimensions =
    options.size !== undefined
      ? ` width="${Math.round(options.size)}" height="${Math.round(options.size)}"`
      : '';
  const label = options.label ? escapeXml(options.label) : '';
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}"${dimensions}`,
    label ? ` role="img" aria-label="${label}"` : '',
    ' shape-rendering="crispEdges">',
    label ? `<title>${label}</title>` : '',
    background ? `<rect width="${total}" height="${total}" fill="${background}"/>` : '',
    data ? `<path fill="${foreground}" d="${data}"/>` : '',
    `<path fill="${eyeColor}" d="${eyes}"/>`,
    '</svg>',
  ].join('');
}
