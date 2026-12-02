import { Resvg } from '@resvg/resvg-js';
import jsQR from 'jsqr';
import { describe, expect, it } from 'vitest';

import {
  createQrSvg,
  type ErrorCorrection,
  type QrContent,
  type SvgOptions,
} from '../src/index.ts';

/**
 * The full chain a download goes through: content → payload → SVG → PNG pixels → decoded text.
 * resvg rasterizes the SVG like the browser canvas does; jsQR reads it like a phone camera.
 */
function scan(svg: string, size: number): string | undefined {
  const image = new Resvg(svg, {
    fitTo: { mode: 'width', value: size },
    background: '#ffffff',
  }).render();
  const pixels = new Uint8ClampedArray(
    image.pixels.buffer,
    image.pixels.byteOffset,
    image.pixels.length,
  );
  return jsQR(pixels, image.width, image.height)?.data;
}

const CONTENTS: Record<string, QrContent> = {
  url: { type: 'url', url: 'qrevermore.com/fr/wifi?utm_source=flyer&x=1#top' },
  'url (uppercase)': { type: 'url', url: 'HTTPS://QREVERMORE.COM/MENU' },
  text: { type: 'text', text: 'Bonjour ! Table 12, menu du jour : 14,50 €' },
  'text (Arabic)': { type: 'text', text: 'مرحبا بكم في مطعمنا — قائمة الطعام' },
  'text (emoji, multiline)': { type: 'text', text: 'Scan me 😀\nsecond line' },
  'text (digits)': { type: 'text', text: '0612345678901234567890' },
  wifi: {
    type: 'wifi',
    ssid: 'Café ;Home:5G',
    password: 'p@ss,w"rd\\',
    security: 'WPA',
    hidden: true,
  },
  'wifi (open)': { type: 'wifi', ssid: 'Guests', security: 'nopass' },
  vcard: {
    type: 'vcard',
    firstName: 'Sara',
    lastName: 'Martin',
    organization: 'Élan Studio',
    title: 'Designer',
    phones: [{ type: 'cell', number: '+33 6 12 34 56 78' }],
    email: 'sara@example.com',
    website: 'https://example.com',
    address: { street: '1 rue de la Paix', city: 'Paris', postalCode: '75002', country: 'France' },
    note: 'Available Monday to Friday, 9:00 to 18:00; ask for the studio tour.',
  },
  'vcard (Arabic)': { type: 'vcard', firstName: 'يوسف', lastName: 'العلوي', organization: 'مطعم' },
};

const STYLES: Record<string, SvgOptions & { errorCorrection?: ErrorCorrection }> = {
  default: {},
  'brand colors, H, quiet zone 2': {
    foreground: '#064e3b',
    eyeColor: '#059669',
    errorCorrection: 'H',
    quietZone: 2,
  },
  'transparent, L, quiet zone 8': { background: null, errorCorrection: 'L', quietZone: 8 },
};

describe.each(Object.entries(STYLES))('round trip, %s style', (_, style) => {
  it.each(Object.entries(CONTENTS))('%s scans back to its payload', (_, content) => {
    const { payload, svg } = createQrSvg(content, style);
    expect(scan(svg, 512)).toBe(payload);
  });
});

it('scans at every download size', () => {
  const { payload, svg } = createQrSvg(CONTENTS.vcard as QrContent);
  for (const size of [512, 1024, 2048]) expect(scan(svg, size)).toBe(payload);
});
