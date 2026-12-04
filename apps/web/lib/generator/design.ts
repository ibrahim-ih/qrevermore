import {
  clampLogoSize,
  clampQuietZone,
  DEFAULT_LOGO_SIZE,
  DEFAULT_PRESET,
  DEFAULT_QUIET_ZONE,
  type DotStyle,
  type ErrorCorrection,
  type EyeStyle,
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

/** How the code looks. Kept apart from the content: switching type keeps the design. */
export interface Design {
  /** The preset in use, or null once a color or a shape has been changed by hand. */
  preset: string | null;
  foreground: string;
  background: string;
  transparent: boolean;
  eyeColor: string;
  dotStyle: DotStyle;
  eyeStyle: EyeStyle;
  logo: DesignLogo | null;
  /** Frame with a call to action under the code; its color follows the dots when null. */
  frame: { text: string; color: string | null } | null;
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
  eyeColor: DEFAULT_PRESET.eyeColor,
  dotStyle: DEFAULT_PRESET.dotStyle,
  eyeStyle: DEFAULT_PRESET.eyeStyle,
  logo: null,
  frame: null,
  errorCorrection: 'auto',
  quietZone: DEFAULT_QUIET_ZONE,
  pngSize: 1024,
};

/** Fields that belong to a preset: changing one of them leaves the preset. */
const PRESET_FIELDS = ['foreground', 'background', 'eyeColor', 'dotStyle', 'eyeStyle'] as const;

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
    dotStyle,
    eyeStyle,
    transparent: false,
  };
}

/** The error correction actually used. */
export const errorCorrectionOf = (design: Design): ErrorCorrection =>
  design.errorCorrection === 'auto' ? (design.logo ? 'H' : 'M') : design.errorCorrection;

/** Rendering options for the engine (colors, shapes, logo, quiet zone). */
export function svgOptionsOf(design: Design): SvgOptions {
  return {
    foreground: design.foreground,
    background: design.transparent ? null : design.background,
    eyeColor: design.eyeColor,
    dotStyle: design.dotStyle,
    eyeStyle: design.eyeStyle,
    quietZone: design.quietZone,
    logo: design.logo
      ? { src: design.logo.src, size: design.logo.size, plate: design.logo.plate }
      : null,
    frame: design.frame
      ? { text: design.frame.text, ...(design.frame.color ? { color: design.frame.color } : {}) }
      : null,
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
