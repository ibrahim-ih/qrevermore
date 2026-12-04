import { describe, expect, it } from 'vitest';

import { buildWifi, escapeWifi } from './wifi.ts';

describe('escapeWifi', () => {
  it('escapes every reserved character', () => {
    expect(escapeWifi('a\\b;c,d:e"f')).toBe(String.raw`a\\b\;c\,d\:e\"f`);
  });

  it('leaves other characters, including non-Latin ones', () => {
    expect(escapeWifi('Café-Wi-Fi مرحبا')).toBe('Café-Wi-Fi مرحبا');
  });
});

describe('buildWifi', () => {
  it('builds a WPA network', () => {
    expect(buildWifi({ ssid: 'Home', password: 'secret123', security: 'WPA' })).toBe(
      'WIFI:T:WPA;S:Home;P:secret123;;',
    );
  });

  it('marks a hidden network and escapes the name and the password', () => {
    expect(
      buildWifi({ ssid: 'My;Net', password: 'p:a,s"s\\', security: 'WEP', hidden: true }),
    ).toBe(String.raw`WIFI:T:WEP;S:My\;Net;P:p\:a\,s\"s\\;H:true;;`);
  });

  it('leaves the password out of an open network', () => {
    expect(buildWifi({ ssid: 'Café', password: 'ignored', security: 'nopass' })).toBe(
      'WIFI:T:nopass;S:Café;;',
    );
  });

  it('keeps spaces of the name and the password', () => {
    expect(buildWifi({ ssid: ' Home ', password: ' pass ', security: 'WPA' })).toBe(
      'WIFI:T:WPA;S: Home ;P: pass ;;',
    );
  });

  it('needs a network name', () => {
    expect(() => buildWifi({ ssid: '', security: 'nopass' })).toThrow(
      expect.objectContaining({ code: 'MISSING_SSID' }),
    );
  });

  it('needs a password for a protected network', () => {
    expect(() => buildWifi({ ssid: 'Home', security: 'WPA' })).toThrow(
      expect.objectContaining({ code: 'MISSING_PASSWORD' }),
    );
  });
});
