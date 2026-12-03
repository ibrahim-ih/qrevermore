import { describe, expect, it } from 'vitest';

import { qrFileName, slugify } from './filename.ts';

describe('slugify', () => {
  it('keeps lowercase ASCII words', () => {
    expect(slugify('  Café Élan — Menu! ')).toBe('cafe-elan-menu');
  });

  it('is empty for other scripts', () => {
    expect(slugify('مرحبا')).toBe('');
  });

  it('stays short', () => {
    expect(slugify('a very long title that goes on and on forever').length).toBeLessThanOrEqual(32);
  });
});

describe('qrFileName', () => {
  it.each([
    [{ type: 'url', url: 'https://www.Example.com/menu' }, 'qrevermore-url-example-com.png'],
    [{ type: 'url', url: 'example.com:8080' }, 'qrevermore-url-example-com.png'],
    [
      { type: 'text', text: 'Hello there, how are you today' },
      'qrevermore-text-hello-there-how-are.png',
    ],
    [{ type: 'wifi', ssid: 'Home 5G', security: 'nopass' }, 'qrevermore-wifi-home-5g.png'],
    [{ type: 'vcard', firstName: 'Sara', lastName: 'Martin' }, 'qrevermore-vcard-sara-martin.png'],
    [{ type: 'vcard', organization: 'Studio' }, 'qrevermore-vcard-studio.png'],
    [{ type: 'wifi', ssid: 'شبكة', security: 'nopass' }, 'qrevermore-wifi.png'],
    [{ type: 'email', to: 'Hello.World@example.com' }, 'qrevermore-email-hello-world.png'],
    [{ type: 'phone', number: '+33 6 12 34 56 78' }, 'qrevermore-phone-5678.png'],
    [{ type: 'location', query: 'Café de Flore, Paris' }, 'qrevermore-location-cafe-de-flore.png'],
    [
      { type: 'event', title: 'Soirée jazz', start: '2026-12-24' },
      'qrevermore-event-soiree-jazz.png',
    ],
  ] as const)('%o → %s', (content, expected) => {
    expect(qrFileName(content, 'png')).toBe(expected);
  });

  it('uses the extension asked for', () => {
    expect(qrFileName({ type: 'text', text: 'x' }, 'svg')).toBe('qrevermore-text-x.svg');
  });
});
