import { encodeMatrix, sceneToSvg } from '@qrevermore/qr';
import { describe, expect, it } from 'vitest';

import { kitCodeWidth, kitScene, kitsFor, type KitSettings } from './kit.ts';
import { INITIAL_STATE } from './state.ts';

const words = {
  wifiTitle: 'Wi-Fi',
  wifiSubtitle: 'Scan',
  network: 'Network',
  password: 'Password',
};
const settings: KitSettings = {
  kit: 'wifi-card',
  headline: 'Scan me',
  subline: '',
  showPassword: true,
  sheetSize: 40,
};
const matrix = encodeMatrix('WIFI:T:WPA;S:Home;P:secret;;');
const texts = (svg: string) => [...svg.matchAll(/<text [^>]*>([^<]*)<\/text>/g)].map((m) => m[1]);

describe('print kits', () => {
  it('offers the Wi-Fi card and business card only for their types', () => {
    expect(kitsFor('wifi')).toEqual(['wifi-card', 'table-tent', 'sheet']);
    expect(kitsFor('vcard')).toEqual(['business-card', 'table-tent', 'sheet']);
    expect(kitsFor('url')).toEqual(['table-tent', 'sheet']);
  });

  it('prints the network and, when asked, the password', () => {
    const state = {
      ...INITIAL_STATE,
      type: 'wifi' as const,
      wifi: { ssid: 'Home', password: 'secret', security: 'WPA' as const, hidden: false },
    };
    const lines = (showPassword: boolean) =>
      texts(sceneToSvg(kitScene(state, matrix, '', { ...settings, showPassword }, words).page));
    expect(lines(true)).toEqual(['Wi-Fi', 'Scan', 'Network', 'Home', 'Password', 'secret']);
    expect(lines(false)).toEqual(['Wi-Fi', 'Scan', 'Network', 'Home']);
  });

  it('puts the contact on the business card and sizes the code for the guide', () => {
    const state = {
      ...INITIAL_STATE,
      type: 'vcard' as const,
      vcard: {
        ...INITIAL_STATE.vcard,
        firstName: 'Sara',
        organization: 'Élan',
        website: 'https://elan.example',
      },
    };
    const { page, code } = kitScene(
      state,
      matrix,
      '',
      { ...settings, kit: 'business-card' },
      words,
    );
    expect(texts(sceneToSvg(page))).toEqual(['Sara', 'Élan', 'elan.example']);
    expect(kitCodeWidth(code, { ...settings, kit: 'business-card' })).toBe(34);
    expect(kitCodeWidth(code, { ...settings, kit: 'sheet', sheetSize: 25 })).toBe(25);
    expect(kitCodeWidth(code, { ...settings, kit: 'table-tent' })).toBe(76);
  });
});
