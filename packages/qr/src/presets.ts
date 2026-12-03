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
