import { describe, expect, it } from 'vitest';

import { DEFAULT_DESIGN, newLogo } from './design.ts';
import { decodeDesign, encodeDesign, LINK_PREFIX } from './link.ts';
import { type GeneratorState, INITIAL_STATE } from './state.ts';

const wifi: GeneratorState = {
  ...INITIAL_STATE,
  type: 'wifi',
  wifi: { ssid: 'Café ; Home', password: 'secret', security: 'WPA', hidden: true },
  design: {
    ...DEFAULT_DESIGN,
    preset: null,
    foreground: '#064e3b',
    dotStyle: 'dots',
    logo: newLogo('data:image/png;base64,AAAA', 'logo.png'),
    frame: { text: 'Scan for Wi-Fi', color: null },
    pngSize: 2048,
  },
};

describe('design links', () => {
  it('round-trips the type, the form and the design', () => {
    const restored = decodeDesign(encodeDesign(wifi));
    expect(restored?.type).toBe('wifi');
    expect(restored?.wifi).toMatchObject({ ssid: 'Café ; Home', security: 'WPA', hidden: true });
    expect(restored?.design).toMatchObject({
      foreground: '#064e3b',
      dotStyle: 'dots',
      frame: { text: 'Scan for Wi-Fi', color: null },
      pngSize: 2048,
    });
  });

  it('never carries the Wi-Fi password or the logo', () => {
    const hash = encodeDesign(wifi);
    expect(
      atob(hash.slice(LINK_PREFIX.length).replace(/-/g, '+').replace(/_/g, '/')),
    ).not.toContain('secret');
    const restored = decodeDesign(hash);
    expect(restored?.wifi.password).toBe('');
    expect(restored?.design.logo).toBeNull();
  });

  it('keeps the preset name when the style still matches it', () => {
    const state = { ...INITIAL_STATE, url: { url: 'example.com' } };
    expect(decodeDesign(encodeDesign(state))?.design.preset).toBe('soft');
  });

  it('ignores anything malformed', () => {
    expect(decodeDesign('')).toBeNull();
    expect(decodeDesign('#other')).toBeNull();
    expect(decodeDesign(`${LINK_PREFIX}%%%`)).toBeNull();
    const bad = btoa(
      JSON.stringify({
        v: 1,
        t: 'url',
        f: { url: 42, extra: 'x' },
        d: { foreground: 'red', dotStyle: 'hearts', quietZone: 99, pngSize: 3000 },
      }),
    );
    const restored = decodeDesign(`${LINK_PREFIX}${bad}`);
    expect(restored?.url).toEqual({ url: '' });
    expect(restored?.design).toMatchObject({
      foreground: DEFAULT_DESIGN.foreground,
      dotStyle: DEFAULT_DESIGN.dotStyle,
      quietZone: 8,
      pngSize: 1024,
    });
    expect(decodeDesign(`${LINK_PREFIX}${btoa(JSON.stringify({ v: 1, t: 'nope' }))}`)).toBeNull();
    expect(decodeDesign(`${LINK_PREFIX}${btoa(JSON.stringify({ v: 9, t: 'url' }))}`)).toBeNull();
  });
});
