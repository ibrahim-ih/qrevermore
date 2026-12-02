import { QrError } from '../errors.ts';

/**
 * `WPA` covers WPA, WPA2 and WPA3 networks: phones pick the protocol when joining, and it is the
 * value every reader understands. `nopass` is an open network.
 */
export type WifiSecurity = 'WPA' | 'WEP' | 'nopass';

export interface WifiContent {
  ssid: string;
  password?: string;
  security: WifiSecurity;
  hidden?: boolean;
}

/** Backslash before the characters the Wi-Fi format reserves: \ ; , : " */
export const escapeWifi = (value: string): string => value.replace(/[\\;,:"]/g, (c) => `\\${c}`);

/** `WIFI:T:WPA;S:<ssid>;P:<password>;H:true;;` (the de facto format read by iOS and Android). */
export function buildWifi({ ssid, password = '', security, hidden = false }: WifiContent): string {
  if (!ssid) throw new QrError('MISSING_SSID', 'The network name is empty.');
  if (security !== 'nopass' && !password) {
    throw new QrError('MISSING_PASSWORD', 'A protected network needs its password.');
  }
  let payload = `WIFI:T:${security};S:${escapeWifi(ssid)};`;
  if (security !== 'nopass') payload += `P:${escapeWifi(password)};`;
  if (hidden) payload += 'H:true;';
  return `${payload};`;
}
