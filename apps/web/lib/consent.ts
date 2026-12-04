/**
 * The visitor's answer to the analytics cookie question, kept in localStorage (not a cookie, so
 * it is never sent anywhere). It is asked again after six months, as the CNIL recommends.
 */
export type ConsentChoice = 'granted' | 'denied';

const KEY = 'consent';
const EVENT = 'consentchange';
/** Six months, in milliseconds. */
export const CONSENT_MAX_AGE = 182 * 24 * 60 * 60 * 1000;

/** A stored answer, or null when there is none, it is malformed or it has expired. */
export function parseConsent(raw: string | null, now = Date.now()): ConsentChoice | null {
  if (!raw) return null;
  try {
    const { choice, at } = JSON.parse(raw) as { choice?: unknown; at?: unknown };
    if ((choice !== 'granted' && choice !== 'denied') || typeof at !== 'number') return null;
    return now - at < CONSENT_MAX_AGE && at <= now ? choice : null;
  } catch {
    return null;
  }
}

export function readConsent(): ConsentChoice | null {
  try {
    return parseConsent(localStorage.getItem(KEY));
  } catch {
    // Storage blocked: ask on every page, never assume a yes.
    return null;
  }
}

export function saveConsent(choice: ConsentChoice) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ choice, at: Date.now() }));
  } catch {
    // Storage blocked: the answer holds for this page only.
  }
  window.dispatchEvent(new CustomEvent<ConsentChoice>(EVENT, { detail: choice }));
}

/** Forgets the answer, so the banner shows again ("Cookie settings" in the footer). */
export function resetConsent() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // Nothing stored.
  }
  window.dispatchEvent(new CustomEvent(EVENT));
}

/** For useSyncExternalStore: calls back when the answer changes, here or in another tab. */
export function subscribeConsent(callback: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === KEY || event.key === null) callback();
  };
  window.addEventListener(EVENT, callback);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener('storage', onStorage);
  };
}
