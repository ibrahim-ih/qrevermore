import {
  CONTENT_TYPES,
  DOT_STYLES,
  EYE_STYLES,
  GRADIENT_ANGLES,
  GRADIENT_TYPES,
  MAX_CAPTION,
  PNG_SIZES,
  PRESETS,
  type QrContentType,
  SOCIAL_NETWORKS,
} from '@qrevermore/qr';

import {
  completeDesign,
  type Design,
  type DesignGradient,
  normalizeHex,
  updateDesign,
} from './design.ts';
import { type GeneratorState, INITIAL_STATE } from './state.ts';

/** The URL fragment that carries a design: `#d=<base64url JSON>`. Never sent to a server. */
export const LINK_PREFIX = '#d=';

const VERSION = 1;

interface Shared {
  v: number;
  t: QrContentType;
  f: Record<string, unknown>;
  d: Partial<Design>;
}

const toBase64Url = (text: string) => {
  let binary = '';
  for (const byte of new TextEncoder().encode(text)) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

const fromBase64Url = (code: string) => {
  const binary = atob(code.replace(/-/g, '+').replace(/_/g, '/'));
  return new TextDecoder().decode(Uint8Array.from(binary, (c) => c.charCodeAt(0)));
};

/**
 * The fragment for the current type, its form and the design. Left out on purpose: the Wi-Fi
 * password (a shared link must not give it away) and the logo (too large for a URL).
 */
export function encodeDesign(state: GeneratorState): string {
  const form: Record<string, unknown> = { ...state[state.type] };
  if (state.type === 'wifi') delete form.password;
  const { logo: _logo, ...design } = state.design;
  const shared: Shared = { v: VERSION, t: state.type, f: form, d: design };
  return `${LINK_PREFIX}${toBase64Url(JSON.stringify(shared))}`;
}

/** Copies the values whose type matches the defaults; everything else is ignored. */
function pick<T extends object>(defaults: T, input: unknown): Partial<T> {
  if (!input || typeof input !== 'object') return {};
  const out: Partial<T> = {};
  for (const key of Object.keys(defaults) as Array<keyof T>) {
    const value = (input as Record<string, unknown>)[key as string];
    if (value !== undefined && typeof value === typeof defaults[key])
      out[key] = value as T[keyof T];
  }
  return out;
}

const oneOf = <T extends string | number>(list: readonly T[], value: unknown): T | undefined =>
  list.includes(value as T) ? (value as T) : undefined;

/**
 * Rebuilds a state from a fragment made by `encodeDesign`, on top of `base`. Anything missing,
 * malformed or out of range keeps the base value, so a damaged link never breaks the page.
 * Returns null when the fragment isn't a design link.
 */
export function decodeDesign(
  hash: string,
  base: GeneratorState = INITIAL_STATE,
): GeneratorState | null {
  if (!hash.startsWith(LINK_PREFIX)) return null;
  let shared: Shared;
  try {
    shared = JSON.parse(fromBase64Url(hash.slice(LINK_PREFIX.length))) as Shared;
  } catch {
    return null;
  }
  if (!shared || shared.v !== VERSION) return null;
  const type = oneOf(CONTENT_TYPES, shared.t);
  if (!type) return null;

  const form = { ...base[type], ...pick(base[type], shared.f) };
  // Choice fields must hold one of their values, not just a string.
  if ('network' in form) form.network = oneOf(SOCIAL_NETWORKS, form.network) ?? 'instagram';
  const d = (shared.d ?? {}) as Record<string, unknown>;
  const color = (value: unknown) =>
    typeof value === 'string' ? (normalizeHex(value) ?? undefined) : undefined;
  const frame =
    d.frame &&
    typeof d.frame === 'object' &&
    typeof (d.frame as { text?: unknown }).text === 'string'
      ? {
          text: (d.frame as { text: string }).text,
          color: color((d.frame as { color?: unknown }).color) ?? null,
        }
      : d.frame === null
        ? null
        : undefined;
  const caption =
    d.caption === null
      ? null
      : d.caption &&
          typeof d.caption === 'object' &&
          typeof (d.caption as { text?: unknown }).text === 'string'
        ? { text: (d.caption as { text: string }).text.slice(0, MAX_CAPTION) }
        : undefined;
  let gradient: DesignGradient | null | undefined;
  if (d.gradient === null) gradient = null;
  else if (d.gradient && typeof d.gradient === 'object') {
    const g = d.gradient as Record<string, unknown>;
    const type = oneOf(GRADIENT_TYPES, g.type);
    const gradientColor = color(g.color);
    gradient =
      type && gradientColor
        ? { type, color: gradientColor, angle: oneOf(GRADIENT_ANGLES, g.angle) ?? 0 }
        : undefined;
  }
  const eyeColor = color(d.eyeColor);
  const eyeStyle = oneOf(EYE_STYLES, d.eyeStyle);
  const patch = Object.fromEntries(
    Object.entries({
      foreground: color(d.foreground),
      background: color(d.background),
      eyeColor,
      // Links made before the eyes had two parts: the center follows the ring.
      eyeInnerColor: color(d.eyeInnerColor) ?? eyeColor,
      gradient,
      transparent: typeof d.transparent === 'boolean' ? d.transparent : undefined,
      dotStyle: oneOf(DOT_STYLES, d.dotStyle),
      eyeStyle,
      eyeInnerStyle: oneOf(EYE_STYLES, d.eyeInnerStyle) ?? eyeStyle,
      errorCorrection: oneOf(['auto', 'L', 'M', 'Q', 'H'] as const, d.errorCorrection),
      quietZone: typeof d.quietZone === 'number' ? d.quietZone : undefined,
      pngSize: oneOf(PNG_SIZES, d.pngSize),
      frame,
      caption,
    }).filter(([, value]) => value !== undefined),
  );
  let design = updateDesign(completeDesign({ ...base.design, logo: null }), patch);
  const preset = oneOf(
    PRESETS.map((p) => p.id),
    d.preset,
  );
  // The preset name is kept only if the colors and shapes still match it.
  const match = PRESETS.find((p) => p.id === preset);
  if (
    match &&
    match.foreground === design.foreground &&
    match.background === design.background &&
    match.eyeColor === design.eyeColor &&
    match.eyeColor === design.eyeInnerColor &&
    match.dotStyle === design.dotStyle &&
    match.eyeStyle === design.eyeStyle &&
    match.eyeStyle === design.eyeInnerStyle &&
    design.gradient === null
  ) {
    design = { ...design, preset: match.id };
  }
  return { ...base, type, [type]: form, design };
}
