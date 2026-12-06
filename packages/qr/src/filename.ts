import type { QrContent } from './payload/index.ts';

const MAX_SLUG = 32;

/** Lowercase ASCII words joined by dashes ("Café Élan!" → "cafe-elan"); empty for other scripts. */
export function slugify(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, MAX_SLUG)
    .replace(/-+$/g, '');
}

function hint(content: QrContent): string {
  switch (content.type) {
    case 'url': {
      const host = content.url
        .trim()
        .replace(/^[a-z][a-z0-9+.-]*:\/\//i, '')
        .split(/[/?#:]/)[0];
      return (host ?? '').replace(/^www\./i, '');
    }
    case 'text':
      return content.text.trim().split(/\s+/).slice(0, 4).join(' ');
    case 'wifi':
      return content.ssid;
    case 'vcard':
      return (
        [content.firstName, content.lastName].filter(Boolean).join(' ') ||
        (content.organization ?? '')
      );
    case 'email':
      return content.to.split('@')[0] ?? '';
    case 'sms':
    case 'phone':
    case 'whatsapp':
      // Last digits only: enough to tell files apart without writing the whole number.
      return content.number.replace(/\D/g, '').slice(-4);
    case 'location':
      return content.query.trim().split(/\s+/).slice(0, 3).join(' ');
    case 'event':
      return content.title;
    case 'sepa':
      return content.name;
    case 'review':
      return 'google';
    case 'social':
      return `${content.network} ${content.handle.replace(/^.*\//, '').replace(/^@/, '')}`;
  }
}

/** Download formats. */
export type QrFileFormat = 'png' | 'svg' | 'pdf' | 'eps';

/** `qrevermore-<type>-<short-slug>.<ext>`, or `qrevermore-<type>.<ext>` when nothing fits a slug. */
export function qrFileName(content: QrContent, extension: QrFileFormat): string {
  const slug = slugify(hint(content));
  return `qrevermore-${content.type}${slug ? `-${slug}` : ''}.${extension}`;
}
