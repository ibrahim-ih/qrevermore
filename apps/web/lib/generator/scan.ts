import {
  contrastRatio,
  MIN_LOGO_SIZE,
  parseHex,
  type QrMatrix,
  renderSvg,
  scanContrast,
} from '@qrevermore/qr';

import {
  type Design,
  type DesignPatch,
  dotColorsOf,
  svgOptionsOf,
  updateDesign,
} from './design.ts';

/** Reads a code drawn as SVG and returns its text, or null when nothing could be read. */
export type Decoder = (svg: string) => Promise<string | null>;

export type ScanIssue = 'unreadable' | 'lowContrast' | 'inverted';

export type FixId =
  'swapColors' | 'darkerDots' | 'logoPlate' | 'smallerLogo' | 'widerMargin' | 'roundedDots' | 'all';

export interface ScanFix {
  id: FixId;
  patch: DesignPatch;
}

export interface ScanReport {
  issue: ScanIssue | null;
  /** A change verified to make the code scan with a good contrast, when one was found. */
  fix: ScanFix | null;
}

/** Pixel size the code is drawn at for decoding. */
const CHECK_SIZE = 400;

/** Minimum contrast between dots and background that the check considers safe. */
const SAFE_CONTRAST = 4.5;

const toHex = (rgb: number[]) =>
  `#${rgb.map((c) => Math.round(c).toString(16).padStart(2, '0')).join('')}`;

/** The color, mixed toward black until it reaches a safe contrast against `background`. */
export function darken(color: string, background: string): string {
  const rgb = parseHex(color);
  if (!rgb) return '#000000';
  for (let step = 1; step <= 20; step++) {
    const candidate = toHex(rgb.map((c) => c * (1 - step * 0.05)));
    if ((contrastRatio(candidate, background) ?? 0) >= SAFE_CONTRAST) return candidate;
  }
  return '#000000';
}

/** The background the code is seen on: white when it is transparent. */
const backgroundOf = (design: Design) => (design.transparent ? '#ffffff' : design.background);

/** Contrast of the dots (worst of the gradient's colors) and of the eyes (worst of both parts). */
function contrasts(design: Design) {
  const background = backgroundOf(design);
  const dots = dotColorsOf(design).map((c) => scanContrast(c, background));
  const eyes = [design.eyeColor, design.eyeInnerColor].map((c) => scanContrast(c, background));
  return {
    background,
    inverted: dots.some((c) => c.inverted),
    dotsGood: dots.every((c) => c.level === 'good'),
    eyesGood: eyes.every((c) => c.level === 'good'),
  };
}

/** What the check looks at, apart from decoding: the colors. */
export function colorIssue(design: Design): ScanIssue | null {
  const { inverted, dotsGood, eyesGood } = contrasts(design);
  if (inverted) return 'inverted';
  if (!dotsGood || !eyesGood) return 'lowContrast';
  return null;
}

/** Candidate fixes for a design, most specific first. */
export function candidateFixes(design: Design): ScanFix[] {
  const fixes: ScanFix[] = [];
  const { background, inverted, dotsGood, eyesGood } = contrasts(design);
  if (inverted && !design.transparent) {
    fixes.push({
      id: 'swapColors',
      patch: {
        foreground: design.background,
        background: design.foreground,
        gradient: null,
        eyeColor: design.background,
        eyeInnerColor: design.background,
      },
    });
  }
  if (!inverted && (!dotsGood || !eyesGood)) {
    const safe = (c: string) =>
      scanContrast(c, background).level === 'good' ? c : darken(c, background);
    fixes.push({
      id: 'darkerDots',
      patch: {
        foreground: safe(design.foreground),
        gradient: design.gradient
          ? { ...design.gradient, color: safe(design.gradient.color) }
          : null,
        eyeColor: safe(design.eyeColor),
        eyeInnerColor: safe(design.eyeInnerColor),
      },
    });
  }
  if (design.logo && !design.logo.plate) {
    fixes.push({ id: 'logoPlate', patch: { logo: { ...design.logo, plate: true } } });
  }
  if (design.logo && design.logo.size > MIN_LOGO_SIZE + 0.04) {
    fixes.push({
      id: 'smallerLogo',
      patch: { logo: { ...design.logo, size: Math.max(MIN_LOGO_SIZE, design.logo.size - 0.08) } },
    });
  }
  if (design.quietZone < 4) fixes.push({ id: 'widerMargin', patch: { quietZone: 4 } });
  if (design.dotStyle === 'dots' || design.dotStyle === 'classy') {
    fixes.push({ id: 'roundedDots', patch: { dotStyle: 'rounded' } });
  }
  return fixes;
}

/**
 * Checks that the code, drawn with this design, reads back as the payload and has safe colors.
 * When it doesn't, tries each candidate fix (then all of them together) and keeps the first one
 * that makes it scan with safe colors.
 */
export async function checkScan(
  matrix: QrMatrix,
  payload: string,
  design: Design,
  decode: Decoder,
  /** What an empty caption shows (`captionOf`). */
  caption = '',
): Promise<ScanReport> {
  const passes = async (d: Design) =>
    colorIssue(d) === null &&
    (await decode(renderSvg(matrix, { ...svgOptionsOf(d, caption), size: CHECK_SIZE }))) ===
      payload;

  const readable =
    (await decode(renderSvg(matrix, { ...svgOptionsOf(design, caption), size: CHECK_SIZE }))) ===
    payload;
  const issue: ScanIssue | null = readable ? colorIssue(design) : 'unreadable';
  if (issue === null) return { issue: null, fix: null };

  const candidates = candidateFixes(design);
  for (const fix of candidates) {
    if (await passes(updateDesign(design, fix.patch))) return { issue, fix };
  }
  if (candidates.length > 1) {
    const patch = candidates.reduce<DesignPatch>((all, fix) => {
      const merged = { ...all, ...fix.patch };
      // Plate and smaller size both change the logo: keep both changes.
      if (all.logo && fix.patch.logo) merged.logo = { ...all.logo, ...fix.patch.logo, plate: true };
      return merged;
    }, {});
    if (await passes(updateDesign(design, patch))) return { issue, fix: { id: 'all', patch } };
  }
  return { issue, fix: null };
}
