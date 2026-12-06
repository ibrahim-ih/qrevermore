import { checkLink, type Safety } from './safety.ts';

/**
 * Domains that dynamic QR code services redirect through. A code that points to one of them
 * works only while its owner's account is active: when a subscription or trial ends, the
 * service shows its own page instead of the destination. Sources: the services' own pages and
 * public lists (redirectsniffer.com, kitlibre.com), checked December 2026.
 */
export const REDIRECTORS: Readonly<Record<string, string>> = {
  'qrco.de': 'QR Code Generator',
  'l.ead.me': 'QR Code Generator',
  'q-r.to': 'QR Code Generator',
  'qr-code-generator.com': 'QR Code Generator',
  'qr1.be': 'QR TIGER',
  'qrzebra.com': 'QR TIGER',
  'qrcode-tiger.com': 'QR TIGER',
  'myqrcode.mobi': 'MyQRCode',
  'qrfy.io': 'QRFY',
  'qrfy.com': 'QRFY',
  'me-qr.com': 'ME-QR',
  'qrcodes.pro': 'Uniqode',
  'qr.beaconstac.com': 'Uniqode',
  'beaconstac.com': 'Uniqode',
  'uniqode.com': 'Uniqode',
  'qr.io': 'QR.io',
  'qr.codes': 'QR.io',
  'qr.link': 'QR.io',
  'qr.new': 'QR.io',
  'flow.page': 'Flowcode',
  'flowcode.com': 'Flowcode',
  'flowto.it': 'Flowcode',
  'scnv.io': 'Scanova',
  'scanova.io': 'Scanova',
  'qrs.ly': 'QR Stuff',
  'qrstuff.com': 'QR Stuff',
  'linko.page': 'QRCodeChimp',
  'qrcc.me': 'QRCodeChimp',
  'qrcodechimp.com': 'QRCodeChimp',
  'uqr.me': 'QRCodeKIT',
  'uqr.to': 'QRCodeKIT',
  'qrkit.co': 'QRCodeKIT',
  'qrd.by': 'QR Planet',
  'qr1.at': 'QR Planet',
  'qrplanet.com': 'QR Planet',
  'qr.page': 'The QR Code Generator',
  'qr-codes.io': 'The QR Code Generator',
  'the-qrcode-generator.com': 'The QR Code Generator',
  'qrcode.link': 'Unitag',
  'qr.kaywa.com': 'Kaywa',
  'qr.net': 'QR.net',
  'qr.de': 'QR.net',
  'qrlink.me': 'GratisQRcode',
  'qrc-ai.com': 'QRCode AI',
  'qrcode-ai.com': 'QRCode AI',
  'qrcodestack.com': 'QR Code Stack',
  'qr1.com': 'QR1',
  'canvaqr.com': 'Canva',
  'hov.to': 'Hovercode',
  'qrgo.is': 'Hovercode',
  'scango.to': 'Hovercode',
  'hovqr.co': 'Hovercode',
  'qrcodedynamic.com': 'QR Code Dynamic',
};

/**
 * Link shorteners: the destination can be changed by the link's owner, and some of them
 * disable links after a while or on free plans.
 */
export const SHORTENERS: Readonly<Record<string, string>> = {
  'bit.ly': 'Bitly',
  'bitly.com': 'Bitly',
  'tinyurl.com': 'TinyURL',
  't.ly': 'T.LY',
  'rebrand.ly': 'Rebrandly',
  'rb.gy': 'rb.gy',
  'ow.ly': 'Hootsuite',
  'buff.ly': 'Buffer',
  'is.gd': 'is.gd',
  'v.gd': 'v.gd',
  'cutt.ly': 'Cuttly',
  'shorturl.at': 'ShortURL',
  's.id': 's.id',
  'short.gy': 'Short.io',
  'tiny.cc': 'tiny.cc',
  'dub.sh': 'Dub',
  'bl.ink': 'BL.INK',
  'lnkd.in': 'LinkedIn',
  't.co': 'X',
  'goo.gl': 'Google (discontinued)',
  'page.link': 'Firebase Dynamic Links (discontinued)',
};

export type ReadKind =
  'url' | 'wifi' | 'contact' | 'event' | 'email' | 'phone' | 'sms' | 'geo' | 'payment' | 'text';

export type Durability =
  /** Points to a redirect service of a dynamic QR code generator. */
  | { status: 'dynamic'; service: string; host: string }
  /** Points to a link shortener: its owner can change or lose it. */
  | { status: 'shortener'; service: string; host: string }
  /** A plain link: it works as long as that site does. */
  | { status: 'link'; host: string }
  /** Everything is in the code (Wi-Fi, contact, text…): it works forever. */
  | { status: 'self-contained' };

export interface ReadResult {
  text: string;
  /** Phishing signs in the link (or a script link), checked on the device. */
  safety: Safety;
  kind: ReadKind;
  /** The link, when the code holds one (normalized with https:// if it had no scheme). */
  url: string | null;
  durability: Durability;
}

/** Looks a host up in a list, matching subdomains too (go.qrco.de → qrco.de). */
function lookup(list: Readonly<Record<string, string>>, host: string): string | null {
  const parts = host.split('.');
  for (let i = 0; i < parts.length - 1; i++) {
    const service = list[parts.slice(i).join('.')];
    if (service) return service;
  }
  return null;
}

/** The link in a decoded text, or null. Bare domains ("qrco.de/abc") count as links. */
function linkOf(text: string): URL | null {
  const trimmed = text.trim();
  if (/\s/.test(trimmed)) return null;
  const candidate = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : /^[a-z0-9-]+(\.[a-z0-9-]+)+(\/\S*)?$/i.test(trimmed)
      ? `https://${trimmed}`
      : null;
  if (!candidate) return null;
  try {
    const url = new URL(candidate);
    return url.hostname.includes('.') ? url : null;
  } catch {
    return null;
  }
}

function kindOf(text: string): ReadKind {
  const upper = text.trimStart().slice(0, 12).toUpperCase();
  if (upper.startsWith('WIFI:')) return 'wifi';
  if (upper.startsWith('BEGIN:VCARD') || upper.startsWith('MECARD:')) return 'contact';
  if (upper.startsWith('BEGIN:VEVENT') || upper.startsWith('BEGIN:VCALEN')) return 'event';
  if (upper.startsWith('MAILTO:') || upper.startsWith('MATMSG:')) return 'email';
  if (upper.startsWith('TEL:')) return 'phone';
  if (upper.startsWith('SMSTO:') || upper.startsWith('SMS:')) return 'sms';
  if (upper.startsWith('GEO:')) return 'geo';
  // EPC069-12 SEPA credit transfer ("GiroCode").
  if (/^BCD\r?\n00[12]\r?\n/.test(text.trimStart())) return 'payment';
  return 'text';
}

/**
 * What a decoded code holds, and whether it will keep working: a code that goes through a
 * dynamic-code service or a shortener depends on an account someone else controls.
 */
export function analyze(text: string): ReadResult {
  const url = linkOf(text);
  const safety = checkLink(text);
  if (!url)
    return {
      text,
      safety,
      kind: kindOf(text),
      url: null,
      durability: { status: 'self-contained' },
    };
  const host = url.hostname.toLowerCase().replace(/^www\./, '');
  const dynamic = lookup(REDIRECTORS, host);
  const shortener = dynamic ? null : lookup(SHORTENERS, host);
  const durability: Durability = dynamic
    ? { status: 'dynamic', service: dynamic, host }
    : shortener
      ? { status: 'shortener', service: shortener, host }
      : { status: 'link', host };
  return { text, safety, kind: 'url', url: url.toString(), durability };
}
