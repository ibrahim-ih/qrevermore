import type { DotStyle, EyeStyle } from './svg.ts';

export interface Preset {
  id: string;
  foreground: string;
  background: string;
  eyeColor: string;
  dotStyle: DotStyle;
  eyeStyle: EyeStyle;
}

/**
 * Ready-made looks. All are dark on light with a contrast of at least 4.5:1, so every one scans
 * (checked by the round-trip tests). The first one is the default.
 */
export const PRESETS: readonly Preset[] = [
  {
    id: 'soft',
    foreground: '#111827',
    background: '#ffffff',
    eyeColor: '#111827',
    dotStyle: 'rounded',
    eyeStyle: 'rounded',
  },
  {
    id: 'classic',
    foreground: '#000000',
    background: '#ffffff',
    eyeColor: '#000000',
    dotStyle: 'square',
    eyeStyle: 'square',
  },
  {
    id: 'emerald',
    foreground: '#064e3b',
    background: '#ffffff',
    eyeColor: '#047857',
    dotStyle: 'rounded',
    eyeStyle: 'rounded',
  },
  {
    id: 'ocean',
    foreground: '#1e3a8a',
    background: '#ffffff',
    eyeColor: '#2563eb',
    dotStyle: 'dots',
    eyeStyle: 'circle',
  },
  {
    id: 'plum',
    foreground: '#4a044e',
    background: '#ffffff',
    eyeColor: '#a21caf',
    dotStyle: 'classy',
    eyeStyle: 'rounded',
  },
  {
    id: 'sunset',
    foreground: '#7c2d12',
    background: '#fff7ed',
    eyeColor: '#c2410c',
    dotStyle: 'rounded',
    eyeStyle: 'circle',
  },
  {
    id: 'ink',
    foreground: '#1c1917',
    background: '#fef3c7',
    eyeColor: '#1c1917',
    dotStyle: 'classy',
    eyeStyle: 'square',
  },
  {
    id: 'dots',
    foreground: '#18181b',
    background: '#ffffff',
    eyeColor: '#18181b',
    dotStyle: 'dots',
    eyeStyle: 'circle',
  },
];

export const DEFAULT_PRESET = PRESETS[0] as Preset;

/** Calls to action a template can put in its frame (translated by the app). */
export type TemplateCta =
  'menu' | 'wifi' | 'shop' | 'event' | 'listing' | 'book' | 'review' | 'follow';

export interface Template extends Preset {
  /** The frame's call to action; the frame takes the eyes' color. */
  cta: TemplateCta;
}

/**
 * Ready-made designs for a trade: colors, shapes and a framed call to action. Like the presets,
 * all are dark on light with a contrast of at least 4.5:1 and pass the round-trip tests.
 */
export const TEMPLATES: readonly Template[] = [
  {
    id: 'restaurant',
    foreground: '#7c2d12',
    background: '#fffbeb',
    eyeColor: '#9a3412',
    dotStyle: 'rounded',
    eyeStyle: 'rounded',
    cta: 'menu',
  },
  {
    id: 'cafe',
    foreground: '#3f2a1d',
    background: '#fdf6ec',
    eyeColor: '#6b4226',
    dotStyle: 'classy',
    eyeStyle: 'leaf',
    cta: 'menu',
  },
  {
    id: 'hotel',
    foreground: '#1e3a8a',
    background: '#ffffff',
    eyeColor: '#1d4ed8',
    dotStyle: 'rounded',
    eyeStyle: 'circle',
    cta: 'wifi',
  },
  {
    id: 'shop',
    foreground: '#831843',
    background: '#fff1f2',
    eyeColor: '#be185d',
    dotStyle: 'dots',
    eyeStyle: 'circle',
    cta: 'shop',
  },
  {
    id: 'event',
    foreground: '#4c1d95',
    background: '#faf5ff',
    eyeColor: '#6d28d9',
    dotStyle: 'diamond',
    eyeStyle: 'leaf',
    cta: 'event',
  },
  {
    id: 'realEstate',
    foreground: '#134e4a',
    background: '#ffffff',
    eyeColor: '#0f766e',
    dotStyle: 'vertical',
    eyeStyle: 'square',
    cta: 'listing',
  },
  {
    id: 'salon',
    foreground: '#701a75',
    background: '#fdf4ff',
    eyeColor: '#a21caf',
    dotStyle: 'horizontal',
    eyeStyle: 'leaf',
    cta: 'book',
  },
  {
    id: 'reviews',
    foreground: '#111827',
    background: '#ffffff',
    eyeColor: '#a16207',
    dotStyle: 'rounded',
    eyeStyle: 'rounded',
    cta: 'review',
  },
];
