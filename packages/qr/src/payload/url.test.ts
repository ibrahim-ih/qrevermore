import { describe, expect, it } from 'vitest';

import { buildUrl } from './url.ts';

describe('buildUrl', () => {
  it.each([
    ['example.com', 'https://example.com'],
    ['  example.com/menu?table=4  ', 'https://example.com/menu?table=4'],
    ['www.example.com', 'https://www.example.com'],
    ['//example.com/a', 'https://example.com/a'],
    ['localhost:3000/x', 'https://localhost:3000/x'],
    ['example.com:8080', 'https://example.com:8080'],
    ['192.168.1.10/admin', 'https://192.168.1.10/admin'],
  ])('adds https:// to %j', (input, expected) => {
    expect(buildUrl(input)).toBe(expected);
  });

  it.each([
    'https://example.com/path#top',
    'http://example.com',
    'HTTPS://EXAMPLE.COM/MENU',
    'https://مثال.com/قائمة',
    'mailto:hello@example.com',
    'tel:+33612345678',
  ])('keeps %j as typed', (input) => {
    expect(buildUrl(input)).toBe(input);
  });

  it('refuses an empty link', () => {
    expect(() => buildUrl('   ')).toThrow(expect.objectContaining({ code: 'EMPTY_CONTENT' }));
  });

  it.each(['hello', 'my site.com', 'https://', 'https://example.', 'http://exa mple.com'])(
    'refuses %j',
    (input) => {
      expect(() => buildUrl(input)).toThrow(expect.objectContaining({ code: 'INVALID_URL' }));
    },
  );
});
