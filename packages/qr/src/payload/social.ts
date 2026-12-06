import { QrError } from '../errors.ts';
import { buildUrl } from './url.ts';

export const SOCIAL_NETWORKS = [
  'instagram',
  'facebook',
  'tiktok',
  'youtube',
  'linkedin',
  'x',
  'telegram',
] as const;

export type SocialNetwork = (typeof SOCIAL_NETWORKS)[number];

/** A social media profile: the network, and the username or the profile's link. */
export interface SocialContent {
  network: SocialNetwork;
  handle: string;
}

/** Profile link per network, and the hosts a pasted link may come from. */
const PROFILES: Readonly<
  Record<SocialNetwork, { url: (handle: string) => string; hosts: RegExp }>
> = {
  instagram: { url: (h) => `https://www.instagram.com/${h}`, hosts: /(^|\.)instagram\.com$/ },
  facebook: {
    url: (h) => `https://www.facebook.com/${h}`,
    hosts: /(^|\.)(facebook\.com|fb\.com|fb\.me)$/,
  },
  tiktok: { url: (h) => `https://www.tiktok.com/@${h}`, hosts: /(^|\.)tiktok\.com$/ },
  youtube: {
    url: (h) => `https://www.youtube.com/@${h}`,
    hosts: /(^|\.)(youtube\.com|youtu\.be)$/,
  },
  linkedin: { url: (h) => `https://www.linkedin.com/in/${h}`, hosts: /(^|\.)linkedin\.com$/ },
  x: { url: (h) => `https://x.com/${h}`, hosts: /(^|\.)(x\.com|twitter\.com)$/ },
  telegram: { url: (h) => `https://t.me/${h}`, hosts: /(^|\.)(t\.me|telegram\.me)$/ },
};

const HANDLE = /^[\p{L}\p{N}._-]{1,100}$/u;

/**
 * The profile link: "@marie.dupont" on Instagram → https://www.instagram.com/marie.dupont. A
 * link to the profile on the same network (company page, channel…) is kept as it is.
 */
export function buildSocial({ network, handle }: SocialContent): string {
  const value = handle.trim();
  if (!value) throw new QrError('EMPTY_CONTENT', 'The username is empty.');
  const profile = PROFILES[network];
  if (value.includes('/')) {
    const url = buildUrl(value);
    const host = /^https?:/i.test(url) ? new URL(url).hostname.toLowerCase() : '';
    if (profile.hosts.test(host)) return url;
    throw new QrError('INVALID_HANDLE', `Not a ${network} profile: ${value}`);
  }
  const name = value.replace(/^@/, '');
  if (!HANDLE.test(name)) throw new QrError('INVALID_HANDLE', `Not a username: ${value}`);
  return profile.url(name);
}
