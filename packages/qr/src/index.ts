export * from './color.ts';
export * from './encode.ts';
export * from './errors.ts';
export * from './filename.ts';
export * from './payload/index.ts';
export * from './png.ts';
export * from './presets.ts';
export * from './svg.ts';

import { encodeMatrix, type EncodeOptions } from './encode.ts';
import { buildPayload, type QrContent } from './payload/index.ts';
import { renderSvg, type SvgOptions } from './svg.ts';

/** Content → payload → matrix → SVG in one call; also returns the payload and the matrix. */
export function createQrSvg(content: QrContent, options: EncodeOptions & SvgOptions = {}) {
  const payload = buildPayload(content);
  const matrix = encodeMatrix(payload, options);
  return { payload, matrix, svg: renderSvg(matrix, options) };
}
