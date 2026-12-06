import { completeDesign, type Design } from './design.ts';

/** A design kept on the device to reuse on other codes. */
export interface SavedStyle {
  id: string;
  /** Number shown in its name ("Style 3"), so names stay stable when others are removed. */
  number: number;
  design: Design;
}

export const STYLES_KEY = 'qrevermore.styles';

/** Enough for a brand or two; a logo makes a style weigh up to a few hundred KB. */
export const MAX_STYLES = 12;

/** Reads the saved styles; anything unreadable is ignored rather than breaking the panel. */
export function parseStyles(raw: string | null): SavedStyle[] {
  if (!raw) return [];
  try {
    const list: unknown = JSON.parse(raw);
    if (!Array.isArray(list)) return [];
    return list
      .filter(
        (item): item is SavedStyle =>
          Boolean(item) &&
          typeof item === 'object' &&
          typeof (item as SavedStyle).id === 'string' &&
          typeof (item as SavedStyle).number === 'number' &&
          typeof (item as SavedStyle).design === 'object' &&
          (item as SavedStyle).design !== null,
      )
      .slice(0, MAX_STYLES)
      .map((item) => ({ ...item, design: completeDesign(item.design) }));
  } catch {
    return [];
  }
}

/**
 * The list with `design` added first. The preset name and the PNG size aren't part of a style;
 * the oldest style goes when the list is full.
 */
export function addStyle(styles: readonly SavedStyle[], design: Design, id: string): SavedStyle[] {
  const number = styles.reduce((max, style) => Math.max(max, style.number), 0) + 1;
  return [{ id, number, design: { ...design, preset: null } }, ...styles].slice(0, MAX_STYLES);
}

export const removeStyle = (styles: readonly SavedStyle[], id: string): SavedStyle[] =>
  styles.filter((style) => style.id !== id);

export function loadStyles(): SavedStyle[] {
  try {
    return parseStyles(localStorage.getItem(STYLES_KEY));
  } catch {
    return [];
  }
}

/** Saves the list; false when the browser refuses (private mode, storage full). */
export function storeStyles(styles: readonly SavedStyle[]): boolean {
  try {
    if (styles.length) localStorage.setItem(STYLES_KEY, JSON.stringify(styles));
    else localStorage.removeItem(STYLES_KEY);
    return true;
  } catch {
    return false;
  }
}
