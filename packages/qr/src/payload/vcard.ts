import { QrError } from '../errors.ts';

export type PhoneType = 'cell' | 'work' | 'home';

export interface VCardPhone {
  type: PhoneType;
  number: string;
}

export interface VCardAddress {
  street?: string;
  city?: string;
  region?: string;
  postalCode?: string;
  country?: string;
}

export interface VCardContent {
  firstName?: string;
  lastName?: string;
  organization?: string;
  title?: string;
  phones?: VCardPhone[];
  email?: string;
  website?: string;
  address?: VCardAddress;
  note?: string;
}

const CRLF = '\r\n';
/** vCard 3.0 (RFC 2426) lines are folded at 75 octets. */
const MAX_LINE_OCTETS = 75;
const encoder = new TextEncoder();

/** Escapes a text value: backslash, comma, semicolon and line breaks (RFC 2426 §4). */
export const escapeVCard = (value: string): string =>
  value
    .trim()
    .replace(/[\\,;]/g, (c) => `\\${c}`)
    .replace(/\r\n?|\n/g, '\\n');

/** Keeps the digits and a leading "+" ("+33 6 12-34-56-78" → "+33612345678"). */
export const normalizePhone = (value: string): string => {
  const trimmed = value.trim();
  const digits = trimmed.replace(/\D/g, '');
  return trimmed.startsWith('+') ? `+${digits}` : digits;
};

/**
 * Folds a line at 75 octets with CRLF + space, never inside a UTF-8 character, so Arabic or
 * accented names stay intact after unfolding.
 */
export function foldLine(line: string): string {
  if (encoder.encode(line).length <= MAX_LINE_OCTETS) return line;
  const parts: string[] = [];
  let current = '';
  let octets = 0;
  // Continuation lines start with a space, which counts toward their 75 octets.
  let limit = MAX_LINE_OCTETS;
  for (const char of line) {
    const size = encoder.encode(char).length;
    if (octets + size > limit) {
      parts.push(current);
      current = '';
      octets = 0;
      limit = MAX_LINE_OCTETS - 1;
    }
    current += char;
    octets += size;
  }
  parts.push(current);
  return parts.join(`${CRLF} `);
}

const PHONE_TYPES: Record<PhoneType, string> = { cell: 'CELL', work: 'WORK', home: 'HOME' };

/** A vCard 3.0, the version read the same way by iOS and Android cameras. */
export function buildVCard(contact: VCardContent): string {
  const first = contact.firstName?.trim() ?? '';
  const last = contact.lastName?.trim() ?? '';
  const org = contact.organization?.trim() ?? '';
  if (!first && !last && !org) {
    throw new QrError('MISSING_NAME', 'A contact needs a name or an organization.');
  }

  const fullName = [first, last].filter(Boolean).join(' ') || org;
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${escapeVCard(last)};${escapeVCard(first)};;;`,
    `FN:${escapeVCard(fullName)}`,
  ];
  if (org) lines.push(`ORG:${escapeVCard(org)}`);
  if (contact.title?.trim()) lines.push(`TITLE:${escapeVCard(contact.title)}`);
  for (const phone of contact.phones ?? []) {
    const number = normalizePhone(phone.number);
    if (number.replace('+', '')) lines.push(`TEL;TYPE=${PHONE_TYPES[phone.type]}:${number}`);
  }
  if (contact.email?.trim()) lines.push(`EMAIL;TYPE=INTERNET:${escapeVCard(contact.email)}`);
  if (contact.website?.trim()) lines.push(`URL:${escapeVCard(contact.website)}`);

  const a = contact.address;
  const adr = [a?.street, a?.city, a?.region, a?.postalCode, a?.country].map((v) =>
    escapeVCard(v ?? ''),
  );
  if (adr.some(Boolean)) lines.push(`ADR;TYPE=WORK:;;${adr.join(';')}`);
  if (contact.note?.trim()) lines.push(`NOTE:${escapeVCard(contact.note)}`);
  lines.push('END:VCARD');

  return lines.map(foldLine).join(CRLF);
}
