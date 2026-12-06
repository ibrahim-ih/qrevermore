/** Why a payload or a code could not be built. The UI maps each code to a translated message. */
export type QrErrorCode =
  | 'EMPTY_CONTENT'
  | 'INVALID_URL'
  | 'MISSING_SSID'
  | 'MISSING_PASSWORD'
  | 'MISSING_NAME'
  | 'CONTENT_TOO_LONG'
  | 'INVALID_COLOR'
  | 'INVALID_LOGO'
  | 'INVALID_EMAIL'
  | 'INVALID_PHONE'
  | 'INVALID_COORDINATES'
  | 'MISSING_TITLE'
  | 'INVALID_DATE'
  | 'MISSING_PAYEE'
  | 'INVALID_IBAN'
  | 'INVALID_BIC'
  | 'INVALID_AMOUNT'
  | 'INVALID_PLACE_ID'
  | 'INVALID_HANDLE';

export class QrError extends Error {
  readonly code: QrErrorCode;

  constructor(code: QrErrorCode, message: string) {
    super(message);
    this.name = 'QrError';
    this.code = code;
  }
}

export const isQrError = (value: unknown): value is QrError => value instanceof QrError;
