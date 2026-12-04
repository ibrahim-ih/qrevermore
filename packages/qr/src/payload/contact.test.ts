import { describe, expect, it } from 'vitest';

import { buildEmail, buildPhone, buildSms, buildWhatsApp } from './contact.ts';

const code = (fn: () => unknown) => {
  try {
    fn();
  } catch (error) {
    return (error as { code?: string }).code;
  }
  return undefined;
};

describe('buildEmail', () => {
  it('builds a bare mailto link', () => {
    expect(buildEmail({ to: ' hello@example.com ' })).toBe('mailto:hello@example.com');
  });

  it('percent-encodes the subject and the body, with CRLF line breaks', () => {
    expect(
      buildEmail({ to: 'a@b.co', subject: 'Réservation & table', body: 'Bonjour,\nà 20 h ?' }),
    ).toBe(
      'mailto:a@b.co?subject=R%C3%A9servation%20%26%20table&body=Bonjour%2C%0D%0A%C3%A0%2020%20h%20%3F',
    );
  });

  it('refuses an empty or invalid address', () => {
    expect(code(() => buildEmail({ to: ' ' }))).toBe('EMPTY_CONTENT');
    expect(code(() => buildEmail({ to: 'not-an-email' }))).toBe('INVALID_EMAIL');
    expect(code(() => buildEmail({ to: 'a@b' }))).toBe('INVALID_EMAIL');
    expect(code(() => buildEmail({ to: 'a b@c.de' }))).toBe('INVALID_EMAIL');
  });
});

describe('buildSms', () => {
  it('builds SMSTO with the message, colons included', () => {
    expect(buildSms({ number: '+33 6 12 34 56 78', message: 'Table 4: ready' })).toBe(
      'SMSTO:+33612345678:Table 4: ready',
    );
  });

  it('allows an empty message', () => {
    expect(buildSms({ number: '0612345678' })).toBe('SMSTO:0612345678:');
  });

  it('refuses a missing or too short number', () => {
    expect(code(() => buildSms({ number: ' - ' }))).toBe('EMPTY_CONTENT');
    expect(code(() => buildSms({ number: '12' }))).toBe('INVALID_PHONE');
  });
});

describe('buildPhone', () => {
  it('builds a tel link', () => {
    expect(buildPhone({ number: '(06) 12 34 56 78' })).toBe('tel:0612345678');
    expect(buildPhone({ number: '112' })).toBe('tel:112');
  });
});

describe('buildWhatsApp', () => {
  it('uses the international number without "+" and encodes the message', () => {
    expect(buildWhatsApp({ number: '+33 6 12 34 56 78', message: 'Bonjour ! مرحبا' })).toBe(
      'https://wa.me/33612345678?text=Bonjour%20!%20%D9%85%D8%B1%D8%AD%D8%A8%D8%A7',
    );
    expect(buildWhatsApp({ number: '0033612345678' })).toBe('https://wa.me/33612345678');
  });

  it('asks for the international format', () => {
    expect(code(() => buildWhatsApp({ number: '06 12 34 56 78' }))).toBe('INVALID_PHONE');
    expect(code(() => buildWhatsApp({ number: '+0612345678' }))).toBe('INVALID_PHONE');
    expect(code(() => buildWhatsApp({ number: '+3361' }))).toBe('INVALID_PHONE');
  });
});
