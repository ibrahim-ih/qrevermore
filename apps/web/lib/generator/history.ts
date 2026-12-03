import type { QrContentType } from '@qrevermore/qr';

import type { GeneratorState } from './state.ts';

/** How many downloaded codes the device keeps. */
export const MAX_RECENT = 10;

export interface RecentCode {
  id: number;
  savedAt: number;
  type: QrContentType;
  /** Text alternative of the code ("QR code for the Wi-Fi network Home"). */
  label: string;
  /** Small SVG data URL for the list. */
  thumbnail: string;
  /** The payload: two downloads of the same code (same design) keep one entry. */
  payload: string;
  state: GeneratorState;
}

const DB = 'qrevermore';
const STORE = 'recent';

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB, 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore(STORE, { keyPath: 'id' });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function run<T>(
  mode: IDBTransactionMode,
  work: (store: IDBObjectStore) => IDBRequest<T> | undefined,
): Promise<T | undefined> {
  return open().then(
    (db) =>
      new Promise<T | undefined>((resolve, reject) => {
        const transaction = db.transaction(STORE, mode);
        const request = work(transaction.objectStore(STORE));
        transaction.oncomplete = () => {
          db.close();
          resolve(request ? request.result : undefined);
        };
        transaction.onerror = () => {
          db.close();
          reject(transaction.error);
        };
      }),
  );
}

/** Newest first. Empty when IndexedDB isn't available (private modes of some browsers). */
export async function listRecent(): Promise<RecentCode[]> {
  try {
    const all = (await run<RecentCode[]>('readonly', (store) => store.getAll())) ?? [];
    return all.sort((a, b) => b.savedAt - a.savedAt);
  } catch {
    return [];
  }
}

/** Saves a downloaded code, replacing an identical one, and keeps only the newest MAX_RECENT. */
export async function addRecent(entry: Omit<RecentCode, 'id' | 'savedAt'>): Promise<void> {
  try {
    const existing = await listRecent();
    const sameDesign = JSON.stringify(entry.state.design);
    const duplicates = existing.filter(
      (code) => code.payload === entry.payload && JSON.stringify(code.state.design) === sameDesign,
    );
    const overflow = existing.filter((code) => !duplicates.includes(code)).slice(MAX_RECENT - 1);
    const now = Date.now();
    await run('readwrite', (store) => {
      for (const code of [...duplicates, ...overflow]) store.delete(code.id);
      return store.put({ ...entry, id: now, savedAt: now });
    });
  } catch {
    // No history in this browser: downloads still work.
  }
}

export async function clearRecent(): Promise<void> {
  try {
    await run('readwrite', (store) => store.clear());
  } catch {
    // Nothing to clear.
  }
}
