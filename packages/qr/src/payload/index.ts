import {
  buildEmail,
  buildPhone,
  buildSms,
  buildWhatsApp,
  type EmailContent,
  type PhoneContent,
  type SmsContent,
  type WhatsAppContent,
} from './contact.ts';
import { buildEvent, type EventContent } from './event.ts';
import { buildLocation, type LocationContent } from './place.ts';
import { buildText } from './text.ts';
import { buildUrl } from './url.ts';
import { buildVCard, type VCardContent } from './vcard.ts';
import { buildWifi, type WifiContent } from './wifi.ts';

export * from './contact.ts';
export * from './event.ts';
export * from './place.ts';
export * from './text.ts';
export * from './url.ts';
export * from './vcard.ts';
export * from './wifi.ts';

/** What the user wants in the code, one shape per content type. */
export type QrContent =
  | { type: 'url'; url: string }
  | { type: 'text'; text: string }
  | ({ type: 'wifi' } & WifiContent)
  | ({ type: 'vcard' } & VCardContent)
  | ({ type: 'email' } & EmailContent)
  | ({ type: 'sms' } & SmsContent)
  | ({ type: 'phone' } & PhoneContent)
  | ({ type: 'whatsapp' } & WhatsAppContent)
  | ({ type: 'location' } & LocationContent)
  | ({ type: 'event' } & EventContent);

export type QrContentType = QrContent['type'];

/** In the order the type picker shows them. */
export const CONTENT_TYPES = [
  'url',
  'text',
  'wifi',
  'vcard',
  'email',
  'sms',
  'phone',
  'whatsapp',
  'location',
  'event',
] as const satisfies readonly QrContentType[];

/** The exact string stored in the QR code for a given content. */
export function buildPayload(content: QrContent): string {
  switch (content.type) {
    case 'url':
      return buildUrl(content.url);
    case 'text':
      return buildText(content.text);
    case 'wifi':
      return buildWifi(content);
    case 'vcard':
      return buildVCard(content);
    case 'email':
      return buildEmail(content);
    case 'sms':
      return buildSms(content);
    case 'phone':
      return buildPhone(content);
    case 'whatsapp':
      return buildWhatsApp(content);
    case 'location':
      return buildLocation(content);
    case 'event':
      return buildEvent(content);
  }
}
