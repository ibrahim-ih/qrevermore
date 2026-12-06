/**
 * Phishing signs in a link, checked on the device with simple rules: no list is downloaded and
 * the link is never sent anywhere. It can't prove a link is safe; it points out the tricks fake
 * login pages use most (look-alike names, a brand in the wrong place, hidden destinations).
 */

export type SafetySign =
  /** javascript:, data:, file:… links run or open something instead of a web page. */
  | 'scheme'
  /** `https://bank.com@evil.example`: the real host is after the @. */
  | 'userinfo'
  /** The host is an IP address, not a name. */
  | 'ip'
  /** Internationalized name (xn--): letters from other alphabets can imitate a known name. */
  | 'punycode'
  /** A known brand appears in the address, but the site isn't the brand's own domain. */
  | 'brand'
  /** The name is one letter away from a known brand (paypa1, g00gle). */
  | 'lookalike'
  /** Not encrypted (http). */
  | 'insecure'
  /** A domain ending often used for throwaway sites. */
  | 'tld'
  /** Many nested subdomains, a way to push the real domain out of view. */
  | 'subdomains';

export interface Safety {
  level: 'ok' | 'caution' | 'danger';
  signs: SafetySign[];
  /** The brand imitated, for the brand and look-alike signs. */
  brand?: string;
}

/** Brands most imitated by phishing pages, with their own registrable domains. */
const BRANDS: Readonly<Record<string, readonly string[]>> = {
  paypal: ['paypal.com', 'paypal.me'],
  apple: ['apple.com', 'icloud.com'],
  icloud: ['icloud.com', 'apple.com'],
  google: [
    'google.com',
    'google.fr',
    'google.es',
    'google.de',
    'google.com.br',
    'g.page',
    'goo.gl',
  ],
  microsoft: ['microsoft.com', 'live.com', 'office.com', 'microsoftonline.com'],
  outlook: ['outlook.com', 'live.com', 'office.com'],
  amazon: [
    'amazon.com',
    'amazon.fr',
    'amazon.es',
    'amazon.de',
    'amazon.com.br',
    'amazon.ae',
    'amzn.to',
  ],
  netflix: ['netflix.com'],
  facebook: ['facebook.com', 'fb.com', 'fb.me'],
  instagram: ['instagram.com'],
  whatsapp: ['whatsapp.com', 'wa.me'],
  linkedin: ['linkedin.com', 'lnkd.in'],
  dhl: ['dhl.com', 'dhl.de', 'dhl.fr'],
  fedex: ['fedex.com'],
  ups: ['ups.com'],
  laposte: ['laposte.fr', 'laposte.net'],
  ameli: ['ameli.fr'],
  binance: ['binance.com'],
  coinbase: ['coinbase.com'],
  revolut: ['revolut.com'],
  wise: ['wise.com'],
  stripe: ['stripe.com'],
  docusign: ['docusign.com', 'docusign.net'],
};

const RISKY_TLDS = new Set([
  'zip',
  'mov',
  'top',
  'xyz',
  'click',
  'link',
  'rest',
  'work',
  'support',
  'gq',
  'tk',
  'ml',
  'cf',
  'ga',
  'cam',
  'quest',
  'icu',
]);

/** Second-level endings under which the registrable domain takes three labels. */
const SECOND_LEVEL = /^(?:co|com|net|org|gov|edu|ac|gouv)\.[a-z]{2}$/;

/** The domain a person registers: "secure.paypal.com.evil.co.uk" → "evil.co.uk". */
export function registrableDomain(host: string): string {
  const labels = host.split('.');
  const lastTwo = labels.slice(-2).join('.');
  return SECOND_LEVEL.test(lastTwo) ? labels.slice(-3).join('.') : lastTwo;
}

/** Levenshtein distance, stopping early above 1 (only near-misses matter here). */
function oneEditApart(a: string, b: string): boolean {
  if (a === b || Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
      continue;
    }
    if (++edits > 1) return false;
    if (a.length > b.length) i++;
    else if (b.length > a.length) j++;
    else {
      i++;
      j++;
    }
  }
  return edits + (a.length - i) + (b.length - j) === 1;
}

/** Digits and letters swapped to imitate a name: g00gle → google, paypa1 → paypal. */
const unleet = (label: string) =>
  label
    .replace(/0/g, 'o')
    .replace(/1/g, 'l')
    .replace(/3/g, 'e')
    .replace(/5/g, 's')
    .replace(/rn/g, 'm');

const isOwn = (brand: string, domain: string) => BRANDS[brand]?.includes(domain) ?? false;

/** What a link looks like, sign by sign. `text` is the decoded content of the code. */
export function checkLink(text: string): Safety {
  const trimmed = text.trim();
  if (/^(?:javascript|data|vbscript|file|blob):/i.test(trimmed))
    return { level: 'danger', signs: ['scheme'] };
  // Plain text, and other schemes (mailto:, tel:, WIFI:…), aren't web links.
  if (/\s/.test(trimmed) || /^[a-z][a-z0-9+.-]*:(?!\/\/|\d)/i.test(trimmed))
    return { level: 'ok', signs: [] };
  let url: URL;
  try {
    url = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`);
  } catch {
    return { level: 'ok', signs: [] };
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return { level: 'ok', signs: [] };

  const signs: SafetySign[] = [];
  let brand: string | undefined;
  const host = url.hostname.toLowerCase().replace(/\.$/, '');
  if (url.username || url.password || /^[a-z]+:\/\/[^/]*@/i.test(trimmed)) signs.push('userinfo');
  const ip = /^\d{1,3}(?:\.\d{1,3}){3}$/.test(host) || host.startsWith('[');
  if (ip) signs.push('ip');
  if (host.split('.').some((label) => label.startsWith('xn--'))) signs.push('punycode');

  if (!ip) {
    const domain = registrableDomain(host);
    const name = domain.split('.')[0] ?? '';
    const brands = Object.keys(BRANDS);
    if (!brands.some((candidate) => isOwn(candidate, domain))) {
      // Whole words only: "pineapple.com" is not about Apple, "paypal-login.com" is.
      const words = [...host.slice(0, -domain.length).split('.'), ...name.split('-')];
      brand = brands.find((candidate) => words.includes(candidate));
      if (brand) signs.push('brand');
      else {
        // Short names (ups, dhl) are one letter away from too many ordinary words.
        brand = brands.find(
          (candidate) =>
            (candidate.length >= 5 && oneEditApart(name, candidate)) ||
            (unleet(name) === candidate && name !== candidate),
        );
        if (brand) signs.push('lookalike');
      }
    }
    if (RISKY_TLDS.has(host.split('.').pop() ?? '')) signs.push('tld');
    if (host.split('.').length > 4) signs.push('subdomains');
  }
  if (url.protocol === 'http:') signs.push('insecure');

  const strong = signs.some((s) =>
    ['userinfo', 'brand', 'lookalike', 'punycode', 'ip'].includes(s),
  );
  return {
    level: strong ? 'danger' : signs.length ? 'caution' : 'ok',
    signs,
    ...(brand ? { brand } : {}),
  };
}
