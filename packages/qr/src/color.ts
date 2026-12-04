/** "#rgb", "#rrggbb" or "#rrggbbaa" → [r, g, b] (0–255); null when it isn't a hex color. */
export function parseHex(value: string): [number, number, number] | null {
  const match = /^#(?:([0-9a-f]{3})|([0-9a-f]{6})(?:[0-9a-f]{2})?)$/i.exec(value.trim());
  if (!match) return null;
  const hex = match[1] ? [...match[1]].map((c) => c + c).join('') : (match[2] as string);
  return [0, 2, 4].map((i) => Number.parseInt(hex.slice(i, i + 2), 16)) as [number, number, number];
}

/** Relative luminance (WCAG 2), 0 for black to 1 for white. */
export function luminance([r, g, b]: [number, number, number]): number {
  const channel = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

/** WCAG contrast ratio between two hex colors, 1 to 21; null if one isn't a hex color. */
export function contrastRatio(a: string, b: string): number | null {
  const ca = parseHex(a);
  const cb = parseHex(b);
  if (!ca || !cb) return null;
  const [hi, lo] = [luminance(ca), luminance(cb)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

export type ContrastLevel = 'good' | 'fair' | 'poor';

/**
 * How well a phone camera tells the dots from the background. Readers want dark dots on a light
 * background with a clear difference; light dots on dark ("inverted") fail on older readers.
 */
export function scanContrast(
  foreground: string,
  background: string,
): {
  ratio: number;
  level: ContrastLevel;
  inverted: boolean;
} {
  const fg = parseHex(foreground);
  const bg = parseHex(background);
  if (!fg || !bg) return { ratio: 1, level: 'poor', inverted: false };
  const ratio = contrastRatio(foreground, background) as number;
  const inverted = luminance(fg) > luminance(bg);
  const level: ContrastLevel = ratio >= 4.5 && !inverted ? 'good' : ratio >= 3 ? 'fair' : 'poor';
  return { ratio, level, inverted };
}
