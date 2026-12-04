import { encode, QrCodeDataType } from 'uqr';

import { QrError } from './errors.ts';

/** L 7 %, M 15 %, Q 25 %, H 30 % of the code can be damaged (or covered by a logo). */
export type ErrorCorrection = 'L' | 'M' | 'Q' | 'H';

export const DEFAULT_ERROR_CORRECTION: ErrorCorrection = 'M';

export interface QrMatrix {
  /** QR version, 1 (21 × 21 modules) to 40 (177 × 177). */
  version: number;
  /** Modules per side, without the quiet zone. */
  size: number;
  errorCorrection: ErrorCorrection;
  /** `modules[y][x]` is true for a dark module. */
  modules: boolean[][];
  /**
   * `pattern[y][x]` is true for the timing and alignment patterns: modules readers use to
   * measure the grid, which styled renderers keep square-ish.
   */
  pattern: boolean[][];
}

export interface EncodeOptions {
  errorCorrection?: ErrorCorrection;
}

/** Characters of the QR alphanumeric mode: uqr encodes such strings more compactly. */
const COMPACT = /^[0-9A-Z $%*+\-./:]*$/;
const utf8 = new TextEncoder();

/**
 * Encodes the payload into a module matrix, in the smallest version that fits. Text outside the
 * numeric and alphanumeric sets is stored as UTF-8 bytes (Arabic, accents, emoji), which phone
 * cameras read without an ECI header.
 */
export function encodeMatrix(payload: string, options: EncodeOptions = {}): QrMatrix {
  if (!payload) throw new QrError('EMPTY_CONTENT', 'Nothing to encode.');
  const errorCorrection = options.errorCorrection ?? DEFAULT_ERROR_CORRECTION;
  // Bytes from TextEncoder: uqr's own conversion relies on encodeURI, which throws on a lone
  // surrogate (half an emoji pasted from somewhere); TextEncoder replaces it instead.
  const data = COMPACT.test(payload) ? payload : Array.from(utf8.encode(payload));
  try {
    const result = encode(data, { ecc: errorCorrection, border: 0 });
    const pattern = result.types.map((row) =>
      row.map((type) => type === QrCodeDataType.Timing || type === QrCodeDataType.Alignment),
    );
    return {
      version: result.version,
      size: result.size,
      errorCorrection,
      modules: result.data,
      pattern,
    };
  } catch (error) {
    if (error instanceof RangeError && /too long/i.test(error.message)) {
      throw new QrError(
        'CONTENT_TOO_LONG',
        `The content is too long for a QR code at error correction ${errorCorrection}.`,
      );
    }
    throw error;
  }
}

/** Top-left corners of the three finder patterns ("eyes"), each 7 × 7 modules. */
export const finderOrigins = (size: number): [number, number][] => [
  [0, 0],
  [size - 7, 0],
  [0, size - 7],
];

/** True when the module belongs to one of the three finder patterns. */
export const isFinderModule = (size: number, x: number, y: number): boolean =>
  (x < 7 && y < 7) || (x >= size - 7 && y < 7) || (x < 7 && y >= size - 7);
