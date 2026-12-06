import { QrError } from '../errors.ts';

/**
 * A SEPA credit transfer as an EPC QR code ("GiroCode", EPC069-12 version 002): banking apps in
 * the euro area read it and fill in the transfer. Everything is optional but the beneficiary
 * and the IBAN.
 */
export interface SepaContent {
  /** Beneficiary name, up to 70 characters. */
  name: string;
  iban: string;
  /** Optional since version 002 inside the EEA. */
  bic?: string;
  /** In euros, as typed: "12.50", "12,50" or "1 250". Empty: the payer types it. */
  amount?: string;
  /** A creditor reference (RF…, checked) or a free text for the payer's statement. */
  reference?: string;
}

/** IBAN length per country (ISO 13616 registry, SEPA countries and their territories). */
const IBAN_LENGTHS: Readonly<Record<string, number>> = {
  AD: 24,
  AT: 20,
  BE: 16,
  BG: 22,
  CH: 21,
  CY: 28,
  CZ: 24,
  DE: 22,
  DK: 18,
  EE: 20,
  ES: 24,
  FI: 18,
  FR: 27,
  GB: 22,
  GI: 23,
  GR: 27,
  HR: 21,
  HU: 28,
  IE: 22,
  IS: 26,
  IT: 27,
  LI: 21,
  LT: 20,
  LU: 20,
  LV: 21,
  MC: 27,
  MT: 31,
  NL: 18,
  NO: 15,
  PL: 28,
  PT: 25,
  RO: 24,
  SE: 24,
  SI: 19,
  SK: 24,
  SM: 27,
  VA: 22,
  AL: 28,
  ME: 22,
  MD: 24,
  MK: 19,
  RS: 22,
};

/** ISO 7064 mod 97-10 of a string of letters and digits, letters as A=10…Z=35. */
function mod97(value: string): number {
  let remainder = 0;
  for (const char of value) {
    const digits = /\d/.test(char) ? char : String(char.charCodeAt(0) - 55);
    for (const digit of digits) remainder = (remainder * 10 + Number(digit)) % 97;
  }
  return remainder;
}

/** "fr76 3000 6000 0112 3456 7890 189" → "FR7630006000011234567890189", or null if invalid. */
export function normalizeIban(input: string): string | null {
  const iban = input.replace(/[\s-]/g, '').toUpperCase();
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(iban)) return null;
  const length = IBAN_LENGTHS[iban.slice(0, 2)];
  if (length !== undefined && iban.length !== length) return null;
  return mod97(iban.slice(4) + iban.slice(0, 4)) === 1 ? iban : null;
}

/** A creditor reference (ISO 11649): "RF" + 2 check digits + up to 21 letters or digits. */
export function isCreditorReference(input: string): boolean {
  const ref = input.replace(/\s/g, '').toUpperCase();
  return /^RF\d{2}[A-Z0-9]{1,21}$/.test(ref) && mod97(ref.slice(4) + ref.slice(0, 4)) === 1;
}

/** "1 250,5" → "1250.50"; null when it isn't an amount from 0.01 to 999,999,999.99. */
export function normalizeAmount(input: string): string | null {
  const compact = input.replace(/[\s\u00a0\u202f€]/g, '').replace(/^EUR/i, '');
  // The last "," or "." with 1 or 2 digits after it is the decimal mark; others group thousands.
  const match = /^(\d{1,3}(?:[.,']?\d{3})*|\d+)(?:[.,](\d{1,2}))?$/.exec(compact);
  if (!match) return null;
  const whole = (match[1] ?? '').replace(/[.,']/g, '');
  const cents = (match[2] ?? '').padEnd(2, '0');
  const value = Number(`${whole}.${cents}`);
  if (!(value >= 0.01 && value <= 999_999_999.99)) return null;
  return value.toFixed(2);
}

const BIC = /^[A-Z]{4}[A-Z]{2}[A-Z0-9]{2}([A-Z0-9]{3})?$/;

/**
 * The EPC payload, one field per line: service tag, version, UTF-8, SEPA credit transfer, BIC,
 * name, IBAN, amount, purpose, structured reference, text. Trailing empty lines are dropped.
 */
export function buildSepa({
  name,
  iban,
  bic = '',
  amount = '',
  reference = '',
}: SepaContent): string {
  const beneficiary = name.trim().replace(/\s+/g, ' ');
  const account = iban.trim();
  if (!beneficiary && !account) throw new QrError('EMPTY_CONTENT', 'The transfer is empty.');
  if (!beneficiary) throw new QrError('MISSING_PAYEE', 'The beneficiary name is required.');
  if (beneficiary.length > 70)
    throw new QrError('CONTENT_TOO_LONG', 'The beneficiary name is longer than 70 characters.');
  const normalizedIban = normalizeIban(account);
  if (!normalizedIban) throw new QrError('INVALID_IBAN', `Not a valid IBAN: ${account}`);
  const normalizedBic = bic.replace(/\s/g, '').toUpperCase();
  if (normalizedBic && !BIC.test(normalizedBic))
    throw new QrError('INVALID_BIC', `Not a valid BIC: ${bic}`);
  let euros = '';
  if (amount.trim()) {
    const value = normalizeAmount(amount);
    if (!value) throw new QrError('INVALID_AMOUNT', `Not a valid amount: ${amount}`);
    euros = `EUR${value}`;
  }
  const text = reference.trim().replace(/\s+/g, ' ');
  const structured = isCreditorReference(text) ? text.replace(/\s/g, '').toUpperCase() : '';
  if (!structured && text.length > 140)
    throw new QrError('CONTENT_TOO_LONG', 'The reference is longer than 140 characters.');
  const lines = [
    'BCD',
    '002',
    '1',
    'SCT',
    normalizedBic,
    beneficiary,
    normalizedIban,
    euros,
    '',
    structured,
    structured ? '' : text,
  ];
  while (lines.at(-1) === '') lines.pop();
  return lines.join('\n');
}
