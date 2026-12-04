import { describe, expect, it } from 'vitest';

import { buildPayload, CONTENT_TYPES, createQrSvg, isQrError, QrError } from './index.ts';

describe('buildPayload', () => {
  it('dispatches on the content type', () => {
    expect(buildPayload({ type: 'url', url: 'example.com' })).toBe('https://example.com');
    expect(buildPayload({ type: 'text', text: 'hi' })).toBe('hi');
    expect(buildPayload({ type: 'wifi', ssid: 'A', security: 'nopass' })).toBe(
      'WIFI:T:nopass;S:A;;',
    );
    expect(buildPayload({ type: 'vcard', firstName: 'Tom' })).toContain('FN:Tom');
    expect(CONTENT_TYPES).toHaveLength(10);
    expect(buildPayload({ type: 'phone', number: '112' })).toBe('tel:112');
  });
});

describe('createQrSvg', () => {
  it('returns the payload, the matrix and the SVG', () => {
    const qr = createQrSvg(
      { type: 'url', url: 'qrevermore.com' },
      { errorCorrection: 'H', quietZone: 2 },
    );
    expect(qr.payload).toBe('https://qrevermore.com');
    expect(qr.matrix.errorCorrection).toBe('H');
    expect(qr.svg).toContain(`viewBox="0 0 ${qr.matrix.size + 4} ${qr.matrix.size + 4}"`);
  });
});

describe('QrError', () => {
  it('carries a code', () => {
    const error = new QrError('MISSING_SSID', 'x');
    expect(isQrError(error)).toBe(true);
    expect(isQrError(new Error('x'))).toBe(false);
    expect(error).toMatchObject({ name: 'QrError', code: 'MISSING_SSID' });
  });
});
