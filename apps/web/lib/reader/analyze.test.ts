import { describe, expect, it } from 'vitest';

import { analyze, REDIRECTORS, SHORTENERS } from './analyze.ts';

describe('analyze', () => {
  it.each([
    ['https://qrco.de/bfXyZ1', 'QR Code Generator', 'qrco.de'],
    ['HTTP://QR1.BE/ABCD', 'QR TIGER', 'qr1.be'],
    ['https://go.linko.page/x', 'QRCodeChimp', 'go.linko.page'],
    ['l.ead.me/bcDef', 'QR Code Generator', 'l.ead.me'],
    ['https://www.flowcode.com/page/abc', 'Flowcode', 'flowcode.com'],
  ])('flags %s as a dynamic code from %s', (text, service, host) => {
    expect(analyze(text)).toMatchObject({
      kind: 'url',
      durability: { status: 'dynamic', service, host },
    });
  });

  it('flags link shorteners apart', () => {
    expect(analyze('https://bit.ly/3abc').durability).toEqual({
      status: 'shortener',
      service: 'Bitly',
      host: 'bit.ly',
    });
  });

  it('reports a plain link with its host, normalized', () => {
    expect(analyze('example.com/menu?table=4')).toEqual({
      text: 'example.com/menu?table=4',
      safety: { level: 'ok', signs: [] },
      kind: 'url',
      url: 'https://example.com/menu?table=4',
      durability: { status: 'link', host: 'example.com' },
    });
  });

  it('flags phishing signs, script links included', () => {
    expect(analyze('https://paypal.secure-login.top/verify').safety.level).toBe('danger');
    expect(analyze('javascript:alert(1)')).toMatchObject({
      kind: 'text',
      safety: { level: 'danger', signs: ['scheme'] },
    });
  });

  it('does not match a domain that only ends like a redirector', () => {
    expect(analyze('https://notqrco.de/x').durability.status).toBe('link');
    expect(analyze('https://qrco.de.example.com/x').durability.status).toBe('link');
  });

  it.each([
    ['WIFI:T:WPA;S:Home;P:secret;;', 'wifi'],
    ['BEGIN:VCARD\nVERSION:3.0\nFN:Sara\nEND:VCARD', 'contact'],
    ['BEGIN:VEVENT\nSUMMARY:Fair\nEND:VEVENT', 'event'],
    ['mailto:a@example.com', 'email'],
    ['tel:+33123456789', 'phone'],
    ['SMSTO:+33612345678:Hi', 'sms'],
    ['geo:48.85,2.29', 'geo'],
    ['BCD\n002\n1\nSCT\n\nRed Cross\nFR7630006000011234567890189', 'payment'],
    ['Table 12, menu du jour', 'text'],
    ['hello', 'text'],
  ])('keeps %j in the code itself (%s)', (text, kind) => {
    expect(analyze(text)).toEqual({
      text,
      safety: { level: 'ok', signs: [] },
      kind,
      url: null,
      durability: { status: 'self-contained' },
    });
  });

  it('lists hosts in lowercase, without a scheme or a path', () => {
    for (const host of [...Object.keys(REDIRECTORS), ...Object.keys(SHORTENERS)]) {
      expect(host).toMatch(/^[a-z0-9-]+(\.[a-z0-9-]+)+$/);
    }
  });
});
