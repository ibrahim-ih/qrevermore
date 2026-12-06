import type { QrContent } from '@qrevermore/qr';

import type { GenerateResult } from './result.ts';

/** Short, human description of what a code holds, for its text alternative. */
export function subject(content: QrContent, payload: string): string {
  switch (content.type) {
    case 'url':
      return payload;
    case 'text':
      return payload.length > 80 ? `${payload.slice(0, 80)}…` : payload;
    case 'wifi':
      return content.ssid;
    case 'vcard':
      return (
        [content.firstName, content.lastName]
          .map((s) => s?.trim())
          .filter(Boolean)
          .join(' ') ||
        (content.organization?.trim() ?? '')
      );
    case 'email':
      return content.to.trim();
    case 'sms':
    case 'phone':
    case 'whatsapp':
      return content.number.trim();
    case 'location':
      return content.query.trim();
    case 'event':
      return content.title.trim();
    case 'social':
      return content.handle.trim();
    case 'review':
      return 'Google';
    case 'sepa':
      return content.name.trim();
  }
}

/**
 * What an empty caption shows under the code: the link without its scheme, or the same short
 * description as the image's text alternative (network name, phone number…).
 */
export function captionOf(result: GenerateResult): string {
  if (result.status !== 'ready') return '';
  if (result.content.type === 'url')
    return result.payload.replace(/^https?:\/\//i, '').replace(/\/$/, '');
  return subject(result.content, result.payload);
}
