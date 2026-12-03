import { useSyncExternalStore } from 'react';

const noop = () => () => {};

/** True once hydrated when the browser can put a PNG on the clipboard. */
function canCopyImage(): boolean {
  return typeof ClipboardItem !== 'undefined' && typeof navigator.clipboard?.write === 'function';
}

/** True once hydrated when the browser can share a PNG file (mostly phones). */
function canShareFiles(): boolean {
  if (typeof navigator.canShare !== 'function' || typeof File === 'undefined') return false;
  try {
    return navigator.canShare({ files: [new File([''], 'qr.png', { type: 'image/png' })] });
  } catch {
    return false;
  }
}

/** What the browser supports, read after hydration (the static HTML assumes nothing). */
export function useShareSupport(): { copy: boolean; share: boolean; link: boolean } {
  const copy = useSyncExternalStore(noop, canCopyImage, () => false);
  const share = useSyncExternalStore(noop, canShareFiles, () => false);
  const link = useSyncExternalStore(
    noop,
    () => typeof navigator.clipboard?.writeText === 'function',
    () => false,
  );
  return { copy, share, link };
}

/**
 * Puts the PNG on the clipboard. The blob is passed as a promise so Safari keeps the click as
 * the user gesture while the image is still being made.
 */
export async function copyPng(png: Promise<Blob>): Promise<void> {
  await navigator.clipboard.write([new ClipboardItem({ 'image/png': png })]);
}

/** Opens the share sheet with the PNG. Resolves false when the user closes it. */
export async function sharePng(png: Blob, fileName: string, title: string): Promise<boolean> {
  try {
    await navigator.share({ files: [new File([png], fileName, { type: 'image/png' })], title });
    return true;
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') return false;
    throw error;
  }
}
