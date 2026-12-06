import { describe, expect, it } from 'vitest';

import { homeOf, pageKey, serviceWorkerSource } from './sw.ts';

describe('pageKey', () => {
  it.each([
    ['/', '/'],
    ['/fr', '/fr'],
    ['/fr/', '/fr'],
    ['/fr/batch?utm_source=x#top', '/fr/batch'],
    ['/qr-code-reader.html', '/qr-code-reader'],
    ['https://qrevermore.com/de/batch', '/de/batch'],
  ])('%s → %s', (href, key) => {
    expect(pageKey(href, 'https://qrevermore.com')).toBe(key);
  });
});

describe('homeOf', () => {
  const locales = ['fr', 'es', 'ar'];
  it.each([
    ['/fr/batch', '/fr'],
    ['/ar', '/ar'],
    ['/batch', '/'],
    ['/', '/'],
    ['/francais', '/'],
  ])('%s → %s', (path, home) => {
    expect(homeOf(path, locales)).toBe(home);
  });
});

describe('serviceWorkerSource', () => {
  const source = serviceWorkerSource({
    version: 'abc123',
    precache: ['/_next/static/chunks/a.js', '/_next/static/chunks/b.css'],
    locales: ['fr', 'ar'],
  });

  it('is a valid script carrying the build version and the files to keep', () => {
    expect(() => new Function(source)).not.toThrow();
    expect(source).toContain('"abc123"');
    expect(source).toContain('"/_next/static/chunks/a.js"');
  });

  it('runs its helpers the same way as here', () => {
    // The worker's globals, stubbed: only its helpers run.
    const fakeSelf = { addEventListener: () => undefined, location: { origin: 'https://x.y' } };
    const result = new Function(
      'self',
      'caches',
      `${source}; return [pageKey('/fr/batch/', 'https://x.y'), homeOf('/ar/x', LOCALES)];`,
    )(fakeSelf, {}) as string[];
    expect(result).toEqual(['/fr/batch', '/ar']);
  });
});
