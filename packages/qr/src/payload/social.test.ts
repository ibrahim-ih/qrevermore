import { describe, expect, it } from 'vitest';

import { buildSocial, SOCIAL_NETWORKS } from './social.ts';

describe('buildSocial', () => {
  it('turns a username into the profile link of each network', () => {
    const links = SOCIAL_NETWORKS.map((network) =>
      buildSocial({ network, handle: '@marie.dupont' }),
    );
    expect(links).toEqual([
      'https://www.instagram.com/marie.dupont',
      'https://www.facebook.com/marie.dupont',
      'https://www.tiktok.com/@marie.dupont',
      'https://www.youtube.com/@marie.dupont',
      'https://www.linkedin.com/in/marie.dupont',
      'https://x.com/marie.dupont',
      'https://t.me/marie.dupont',
    ]);
  });

  it('keeps a profile link of the same network', () => {
    expect(buildSocial({ network: 'linkedin', handle: 'linkedin.com/company/acme' })).toBe(
      'https://linkedin.com/company/acme',
    );
    expect(buildSocial({ network: 'x', handle: 'https://twitter.com/acme' })).toBe(
      'https://twitter.com/acme',
    );
  });

  it('refuses an empty name, spaces or a link to another site', () => {
    expect(() => buildSocial({ network: 'tiktok', handle: ' ' })).toThrow(
      expect.objectContaining({ code: 'EMPTY_CONTENT' }),
    );
    expect(() => buildSocial({ network: 'tiktok', handle: 'marie dupont' })).toThrow(
      expect.objectContaining({ code: 'INVALID_HANDLE' }),
    );
    expect(() => buildSocial({ network: 'instagram', handle: 'example.com/marie' })).toThrow(
      expect.objectContaining({ code: 'INVALID_HANDLE' }),
    );
  });
});
