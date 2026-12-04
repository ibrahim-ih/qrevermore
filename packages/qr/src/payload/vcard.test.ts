import { describe, expect, it } from 'vitest';

import { buildVCard, escapeVCard, foldLine, normalizePhone } from './vcard.ts';

const lines = (vcard: string) => vcard.split('\r\n');

describe('escapeVCard', () => {
  it('escapes backslash, comma, semicolon and line breaks', () => {
    expect(escapeVCard(' a\\b,c;d\r\ne\nf ')).toBe(String.raw`a\\b\,c\;d\ne\nf`);
  });
});

describe('normalizePhone', () => {
  it.each([
    ['+33 6 12-34-56-78', '+33612345678'],
    ['(06) 12 34 56 78', '0612345678'],
    [' +1 (555) 010-9999 ', '+15550109999'],
  ])('%j → %j', (input, expected) => {
    expect(normalizePhone(input)).toBe(expected);
  });
});

describe('foldLine', () => {
  const octets = (s: string) => new TextEncoder().encode(s).length;

  it('keeps short lines', () => {
    expect(foldLine('FN:Sara')).toBe('FN:Sara');
  });

  it('folds long lines at 75 octets without splitting a character', () => {
    const line = `NOTE:${'مرحبا بكم '.repeat(12)}`;
    const folded = foldLine(line);
    const parts = folded.split('\r\n');
    expect(parts.length).toBeGreaterThan(1);
    for (const part of parts) expect(octets(part)).toBeLessThanOrEqual(75);
    expect(parts.slice(1).every((p) => p.startsWith(' '))).toBe(true);
    // Unfolding (RFC 2425 §5.8.1) gives the line back.
    expect(folded.replace(/\r\n /g, '')).toBe(line);
  });
});

describe('buildVCard', () => {
  it('builds a full vCard 3.0', () => {
    const vcard = buildVCard({
      firstName: 'Sara',
      lastName: 'Martin',
      organization: 'Studio, Inc.',
      title: 'Designer',
      phones: [
        { type: 'cell', number: '+33 6 12 34 56 78' },
        { type: 'work', number: '01 23 45 67 89' },
        { type: 'home', number: ' - ' },
      ],
      email: 'sara@example.com',
      website: 'https://example.com',
      address: {
        street: '1 rue de la Paix',
        city: 'Paris',
        postalCode: '75002',
        country: 'France',
      },
      note: 'Line 1\nLine 2',
    });
    expect(lines(vcard)).toEqual([
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:Martin;Sara;;;',
      'FN:Sara Martin',
      'ORG:Studio\\, Inc.',
      'TITLE:Designer',
      'TEL;TYPE=CELL:+33612345678',
      'TEL;TYPE=WORK:0123456789',
      'EMAIL;TYPE=INTERNET:sara@example.com',
      'URL:https://example.com',
      'ADR;TYPE=WORK:;;1 rue de la Paix;Paris;;75002;France',
      'NOTE:Line 1\\nLine 2',
      'END:VCARD',
    ]);
  });

  it('keeps non-Latin names in UTF-8', () => {
    expect(lines(buildVCard({ firstName: 'يوسف', lastName: 'العلوي' }))).toContain(
      'FN:يوسف العلوي',
    );
  });

  it('uses the organization as display name when there is no person', () => {
    const vcard = lines(buildVCard({ organization: 'Café Nadia' }));
    expect(vcard).toContain('N:;;;;');
    expect(vcard).toContain('FN:Café Nadia');
  });

  it('leaves out empty fields', () => {
    expect(lines(buildVCard({ firstName: 'Tom', email: ' ', address: {} }))).toEqual([
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:;Tom;;;',
      'FN:Tom',
      'END:VCARD',
    ]);
  });

  it('needs a name or an organization', () => {
    expect(() => buildVCard({ firstName: ' ', email: 'a@b.c' })).toThrow(
      expect.objectContaining({ code: 'MISSING_NAME' }),
    );
  });
});
