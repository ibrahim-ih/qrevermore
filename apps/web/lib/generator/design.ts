import {
  clampLogoSize,
  clampQuietZone,
  DEFAULT_LOGO_SIZE,
  DEFAULT_PRESET,
  DEFAULT_QUIET_ZONE,
  type DotStyle,
  type ErrorCorrection,
  type EyeStyle,
  type GradientAngle,
  type GradientType,
  parseHex,
  type PngSize,
  PRESETS,
  type SvgOptions,
} from '@qrevermore/qr';

export interface DesignLogo {
  /** PNG data URL made on the device (lib/generator/logo.ts). */
  src: string;
  /** What it was made from, for the panel: the file name or the built-in icon id. */
  name: string;
  size: number;
  plate: boolean;
}

/** Two-color gradient on the dots, from `foreground` to `color`. */
export interface DesignGradient {
  type: GradientType;
  color: string;
  /** Direction of a linear gradient, in degrees. */
  angle: GradientAngle;
}

/** How the code looks. Kept apart from the content: switching type keeps the design. */
export interface Design {
  /** The preset in use, or null once a color or a shape has been changed by hand. */
  preset: string | null;
  foreground: string;
  background: string;
  transparent: boolean;
  /** Gradient on the dots, or null for a flat color. */
  gradient: DesignGradient | null;
  /** Outer ring of the eyes. */
  eyeColor: string;
  /** Center of the eyes. */
  eyeInnerColor: string;
  dotStyle: DotStyle;
  /** Shape of the eyes' outer ring. */
  eyeStyle: EyeStyle;
  /** Shape of the eyes' center. */
  eyeInnerStyle: EyeStyle;
  logo: DesignLogo | null;
  /** Frame with a call to action under the code; its color follows the dots when null. */
  frame: { text: string; color: string | null } | null;
  /** Text under the code; an empty text shows what the code holds (the link, the network…). */
  caption: { text: string } | null;
  /** `auto`: M, or H as soon as there is a logo (it hides part of the code). */
  errorCorrection: 'auto' | ErrorCorrection;
  quietZone: number;
  pngSize: PngSize;
}

export const DEFAULT_DESIGN: Design = {
  preset: DEFAULT_PRESET.id,
  foreground: DEFAULT_PRESET.foreground,
  background: DEFAULT_PRESET.background,
  transparent: false,
  gradient: null,
  eyeColor: DEFAULT_PRESET.eyeColor,
  eyeInnerColor: DEFAULT_PRESET.eyeColor,
  dotStyle: DEFAULT_PRESET.dotStyle,
  eyeStyle: DEFAULT_PRESET.eyeStyle,
  eyeInnerStyle: DEFAULT_PRESET.eyeStyle,
  logo: null,
  frame: null,
  caption: null,
  errorCorrection: 'auto',
  quietZone: DEFAULT_QUIET_ZONE,
  pngSize: 1024,
};

/** Fields that belong to a preset: changing one of them leaves the preset. */
const PRESET_FIELDS = [
  'foreground',
  'background',
  'gradient',
  'eyeColor',
  'eyeInnerColor',
  'dotStyle',
  'eyeStyle',
  'eyeInnerStyle',
] as const;

export type DesignPatch = Partial<Omit<Design, 'preset'>>;

export function updateDesign(design: Design, patch: DesignPatch): Design {
  const next = { ...design, ...patch };
  next.quietZone = clampQuietZone(next.quietZone);
  if (next.logo) next.logo = { ...next.logo, size: clampLogoSize(next.logo.size) };
  const leavesPreset = PRESET_FIELDS.some((key) => key in patch && patch[key] !== design[key]);
  return leavesPreset ? { ...next, preset: null } : next;
}

export function applyPreset(design: Design, id: string): Design {
  const preset = PRESETS.find((p) => p.id === id);
  if (!preset) return design;
  const { foreground, background, eyeColor, dotStyle, eyeStyle } = preset;
  return {
    ...design,
    preset: id,
    foreground,
    background,
    eyeColor,
    eyeInnerColor: eyeColor,
    dotStyle,
    eyeStyle,
    eyeInnerStyle: eyeStyle,
    gradient: null,
    transparent: false,
  };
}

/**
 * A design saved before some options existed (recent codes, design links), completed with the
 * defaults. The eyes' center follows the ring, as it did when it couldn't be set apart.
 */
export function completeDesign(saved: Partial<Design>): Design {
  const design = { ...DEFAULT_DESIGN, ...saved };
  return {
    ...design,
    gradient: saved.gradient ?? null,
    caption: saved.caption ?? null,
    eyeInnerColor: saved.eyeInnerColor ?? design.eyeColor,
    eyeInnerStyle: saved.eyeInnerStyle ?? design.eyeStyle,
  };
}

/** Every color the dots take: the foreground, and the gradient's end when there is one. */
export const dotColorsOf = (design: Design): string[] =>
  design.gradient ? [design.foreground, design.gradient.color] : [design.foreground];

/** The error correction actually used. */
export const errorCorrectionOf = (design: Design): ErrorCorrection =>
  design.errorCorrection === 'auto' ? (design.logo ? 'H' : 'M') : design.errorCorrection;

/**
 * Rendering options for the engine (colors, shapes, logo, quiet zone). `autoCaption` is what an
 * empty caption shows: a short form of what the code holds (`captionOf`).
 */
export function svgOptionsOf(design: Design, autoCaption = ''): SvgOptions {
  return {
    foreground: design.foreground,
    background: design.transparent ? null : design.background,
    gradient: design.gradient,
    eyeColor: design.eyeColor,
    eyeInnerColor: design.eyeInnerColor,
    dotStyle: design.dotStyle,
    eyeStyle: design.eyeStyle,
    eyeInnerStyle: design.eyeInnerStyle,
    quietZone: design.quietZone,
    logo: design.logo
      ? { src: design.logo.src, size: design.logo.size, plate: design.logo.plate }
      : null,
    frame: design.frame
      ? { text: design.frame.text, ...(design.frame.color ? { color: design.frame.color } : {}) }
      : null,
    caption: design.caption ? design.caption.text.trim() || autoCaption : null,
  };
}

export const newLogo = (src: string, name: string): DesignLogo => ({
  src,
  name,
  size: DEFAULT_LOGO_SIZE,
  plate: true,
});

/** Normalizes "#ABC" or "abc123" to "#aabbcc" / "#abc123"; null when it isn't a color yet. */
export function normalizeHex(input: string): string | null {
  const value = input.trim().startsWith('#') ? input.trim() : `#${input.trim()}`;
  const rgb = parseHex(value);
  if (!rgb || !/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(value)) return null;
  return `#${rgb.map((c) => c.toString(16).padStart(2, '0')).join('')}`;
}
