import { buildText } from './text.ts';
import { buildUrl } from './url.ts';
import { buildVCard, type VCardContent } from './vcard.ts';
import { buildWifi, type WifiContent } from './wifi.ts';

export * from './text.ts';
export * from './url.ts';
export * from './vcard.ts';
export * from './wifi.ts';

/** What the user wants in the code, one shape per content type. */
export type QrContent =
  | { type: 'url'; url: string }
  | { type: 'text'; text: string }
  | ({ type: 'wifi' } & WifiContent)
  | ({ type: 'vcard' } & VCardContent);

export type QrContentType = QrContent['type'];

export const CONTENT_TYPES = [
  'url',
  'text',
  'wifi',
  'vcard',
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
  }
}
