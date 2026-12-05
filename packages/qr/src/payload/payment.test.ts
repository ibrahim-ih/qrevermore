import { describe, expect, it } from 'vitest';

import { buildSepa, isCreditorReference, normalizeAmount, normalizeIban } from './payment.ts';

describe('normalizeIban', () => {
  it('accepts IBANs with spaces and lowercase, checked with mod 97', () => {
    expect(normalizeIban('fr76 3000 6000 0112 3456 7890 189')).toBe('FR7630006000011234567890189');
    expect(normalizeIban('DE89 3704 0044 0532 0130 00')).toBe('DE89370400440532013000');
    expect(normalizeIban('GB82-WEST-1234-5698-7654-32')).toBe('GB82WEST12345698765432');
  });

  it('refuses a wrong check digit, a wrong length or a malformed value', () => {
    expect(normalizeIban('FR7630006000011234567890188')).toBeNull();
    expect(normalizeIban('DE8937040044053201300')).toBeNull();
    expect(normalizeIban('1234')).toBeNull();
    expect(normalizeIban('')).toBeNull();
  });
});

describe('normalizeAmount', () => {
  it('reads dots, commas and thousand separators', () => {
    expect(normalizeAmount('12')).toBe('12.00');
    expect(normalizeAmount('12,5')).toBe('12.50');
    expect(normalizeAmount('12.50 €')).toBe('12.50');
    expect(normalizeAmount('1 250,99')).toBe('1250.99');
    expect(normalizeAmount('1.250,99')).toBe('1250.99');
    expect(normalizeAmount('1,250.99')).toBe('1250.99');
    expect(normalizeAmount('0.01')).toBe('0.01');
  });

  it('refuses zero, negative, too large or malformed amounts', () => {
    for (const value of ['0', '-5', '1000000000', '12.3456', 'abc', '1,2,3'])
      expect(normalizeAmount(value), value).toBeNull();
  });
});

describe('isCreditorReference', () => {
  it('checks the RF reference with mod 97', () => {
    expect(isCreditorReference('RF18 5390 0754 7034')).toBe(true);
    expect(isCreditorReference('RF18539007547035')).toBe(false);
    expect(isCreditorReference('Invoice 42')).toBe(false);
  });
});

describe('buildSepa', () => {
  const base = { name: 'Red Cross', iban: 'FR76 3000 6000 0112 3456 7890 189' };

  it('writes the EPC fields, version 002, without trailing empty lines', () => {
    expect(buildSepa(base)).toBe('BCD\n002\n1\nSCT\n\nRed Cross\nFR7630006000011234567890189');
  });

  it('adds BIC, amount and a free text', () => {
    expect(
      buildSepa({ ...base, bic: 'bnpa frpp xxx', amount: '25,5', reference: 'Invoice 42' }),
    ).toBe(
      'BCD\n002\n1\nSCT\nBNPAFRPPXXX\nRed Cross\nFR7630006000011234567890189\nEUR25.50\n\n\nInvoice 42',
    );
  });

  it('puts a creditor reference in the structured field', () => {
    expect(buildSepa({ ...base, reference: 'rf18 5390 0754 7034' })).toBe(
      'BCD\n002\n1\nSCT\n\nRed Cross\nFR7630006000011234567890189\n\n\nRF18539007547034',
    );
  });

  it('says what is wrong', () => {
    const code = (fn: () => unknown) => {
      try {
        fn();
      } catch (error) {
        return (error as { code: string }).code;
      }
      return null;
    };
    expect(code(() => buildSepa({ name: '', iban: '' }))).toBe('EMPTY_CONTENT');
    expect(code(() => buildSepa({ ...base, name: ' ' }))).toBe('MISSING_PAYEE');
    expect(code(() => buildSepa({ ...base, iban: 'FR76 0000' }))).toBe('INVALID_IBAN');
    expect(code(() => buildSepa({ ...base, bic: 'BNP' }))).toBe('INVALID_BIC');
    expect(code(() => buildSepa({ ...base, amount: '0' }))).toBe('INVALID_AMOUNT');
    expect(code(() => buildSepa({ ...base, name: 'x'.repeat(71) }))).toBe('CONTENT_TOO_LONG');
    expect(code(() => buildSepa({ ...base, reference: 'x'.repeat(141) }))).toBe('CONTENT_TOO_LONG');
  });
});
