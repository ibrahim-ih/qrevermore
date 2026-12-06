import { describe, expect, it } from 'vitest';

import { checkLink, registrableDomain } from './safety.ts';

describe('checkLink', () => {
  it.each([
    'https://qrevermore.com/menu',
    'qrevermore.com',
    'https://www.paypal.com/signin',
    'https://accounts.google.com/',
    'https://pineapple.com/apple-pie',
    'https://cups.example/order',
    'WIFI:T:WPA;S:Home;P:x;;',
    'https://www.bbc.co.uk/news',
  ])('finds nothing wrong with %s', (text) => {
    expect(checkLink(text)).toEqual({ level: 'ok', signs: [] });
  });

  it.each([
    ['javascript:alert(1)', ['scheme'], undefined],
    ['https://paypal.com@evil.example/login', ['userinfo'], undefined],
    ['http://192.168.1.10/login', ['ip', 'insecure'], undefined],
    ['https://xn--pypal-4ve.com', ['punycode'], undefined],
    ['https://paypal.secure-login.top/verify', ['brand', 'tld'], 'paypal'],
    ['https://amazon-refund.com', ['brand'], 'amazon'],
    ['https://paypa1.com', ['lookalike'], 'paypal'],
    ['https://g00gle.com', ['lookalike'], 'google'],
    ['https://netfliix.com', ['lookalike'], 'netflix'],
  ] as const)('flags %s', (text, signs, brand) => {
    const safety = checkLink(text);
    expect(safety.level).toBe('danger');
    expect(safety.signs).toEqual(signs);
    expect(safety.brand).toBe(brand);
  });

  it('only cautions for plain http, risky endings and deep subdomains', () => {
    expect(checkLink('http://example.com')).toEqual({ level: 'caution', signs: ['insecure'] });
    expect(checkLink('https://shop.example.xyz')).toEqual({ level: 'caution', signs: ['tld'] });
    expect(checkLink('https://a.b.c.d.example.com').signs).toEqual(['subdomains']);
  });

  it('finds the registrable domain', () => {
    expect(registrableDomain('secure.paypal.com.evil.co.uk')).toBe('evil.co.uk');
    expect(registrableDomain('www.paypal.com')).toBe('paypal.com');
  });
});
