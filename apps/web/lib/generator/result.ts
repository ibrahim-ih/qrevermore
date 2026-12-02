import {
  buildPayload,
  encodeMatrix,
  isQrError,
  type QrContent,
  type QrErrorCode,
  type QrMatrix,
} from '@qrevermore/qr';

export type GenerateResult =
  | { status: 'blank' }
  | { status: 'error'; code: QrErrorCode }
  | { status: 'ready'; content: QrContent; payload: string; matrix: QrMatrix };

/** Builds the code for the preview and the downloads; engine errors become codes for the UI. */
export function generate(content: QrContent, blank: boolean): GenerateResult {
  if (blank) return { status: 'blank' };
  try {
    const payload = buildPayload(content);
    return { status: 'ready', content, payload, matrix: encodeMatrix(payload) };
  } catch (error) {
    if (isQrError(error)) return { status: 'error', code: error.code };
    throw error;
  }
}

/** The form field an error belongs to, so it can be shown next to it. */
export const ERROR_FIELD: Partial<Record<QrErrorCode, string>> = {
  INVALID_URL: 'url',
  MISSING_SSID: 'ssid',
  MISSING_PASSWORD: 'password',
  MISSING_NAME: 'firstName',
};
