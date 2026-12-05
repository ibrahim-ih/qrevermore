import {
  buildPayload,
  type ErrorCorrection,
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
export function generate(
  content: QrContent,
  blank: boolean,
  errorCorrection: ErrorCorrection = 'M',
): GenerateResult {
  if (blank) return { status: 'blank' };
  try {
    const payload = buildPayload(content);
    return {
      status: 'ready',
      content,
      payload,
      matrix: encodeMatrix(payload, { errorCorrection }),
    };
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
  INVALID_EMAIL: 'to',
  INVALID_PHONE: 'number',
  INVALID_COORDINATES: 'query',
  MISSING_TITLE: 'title',
  INVALID_DATE: 'start',
  MISSING_PAYEE: 'name',
  INVALID_IBAN: 'iban',
  INVALID_BIC: 'bic',
  INVALID_AMOUNT: 'amount',
  INVALID_PLACE_ID: 'placeId',
  INVALID_HANDLE: 'handle',
};
