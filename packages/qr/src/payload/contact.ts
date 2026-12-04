import { QrError } from '../errors.ts';
import { normalizePhone } from './vcard.ts';

export interface EmailContent {
  to: string;
  subject?: string;
  body?: string;
}

export interface SmsContent {
  number: string;
  message?: string;
}

export interface PhoneContent {
  number: string;
}

export interface WhatsAppContent {
  number: string;
  message?: string;
}

const EMAIL = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]+$/;

/** Line breaks as CRLF, the form mail apps expect in a mailto: body (RFC 6068). */
const crlf = (value: string) => value.replace(/\r\n?|\n/g, '\r\n');

/** `mailto:` link with an optional subject and body, percent-encoded. */
export function buildEmail({ to, subject = '', body = '' }: EmailContent): string {
  const address = to.trim();
  if (!address) throw new QrError('EMPTY_CONTENT', 'The email address is empty.');
  if (!EMAIL.test(address)) throw new QrError('INVALID_EMAIL', `Not an email address: ${address}`);
  const params = [
    subject.trim() && `subject=${encodeURIComponent(subject.trim())}`,
    body.trim() && `body=${encodeURIComponent(crlf(body.trim()))}`,
  ].filter(Boolean);
  return `mailto:${address}${params.length ? `?${params.join('&')}` : ''}`;
}

/** A phone number with at least 3 digits, kept with its leading "+". */
function phone(number: string): string {
  const normalized = normalizePhone(number);
  if (!normalized.replace('+', ''))
    throw new QrError('EMPTY_CONTENT', 'The phone number is empty.');
  if (normalized.replace('+', '').length < 3) {
    throw new QrError('INVALID_PHONE', `Not a phone number: ${number}`);
  }
  return normalized;
}

/** `SMSTO:<number>:<message>`, read by iOS and Android cameras as a prefilled text message. */
export function buildSms({ number, message = '' }: SmsContent): string {
  return `SMSTO:${phone(number)}:${message.replace(/\r\n?/g, '\n')}`;
}

/** `tel:<number>`. */
export function buildPhone({ number }: PhoneContent): string {
  return `tel:${phone(number)}`;
}

/**
 * `https://wa.me/<number>?text=<message>`. WhatsApp needs the international number without "+"
 * or leading zeros, so a local number ("06…") is refused with a hint to add the country code.
 */
export function buildWhatsApp({ number, message = '' }: WhatsAppContent): string {
  const normalized = phone(number);
  const international = normalized.startsWith('+')
    ? normalized.slice(1)
    : normalized.startsWith('00')
      ? normalized.slice(2)
      : null;
  if (!international || international.startsWith('0') || international.length < 7) {
    throw new QrError('INVALID_PHONE', 'WhatsApp needs the number in international format.');
  }
  const text = message.trim();
  return `https://wa.me/${international}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}
