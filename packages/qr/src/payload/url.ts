import { QrError } from '../errors.ts';

/** `scheme:` at the start, but not `host:port` ("localhost:3000", "example.com:8080"). */
const SCHEME = /^[a-z][a-z0-9+.-]*:/i;
const HOST_PORT = /^[^:/?#]+:\d/;

/**
 * The link as it will be encoded: trimmed, with `https://` added when no scheme is given
 * ("example.com/menu" → "https://example.com/menu"). Other schemes (mailto:, tel:…) are kept.
 * The rest of the text is kept as typed, so the code holds exactly what the user sees.
 */
export function buildUrl(input: string): string {
  const value = input.trim();
  if (!value) throw new QrError('EMPTY_CONTENT', 'The link is empty.');
  if (/\s/.test(value)) throw new QrError('INVALID_URL', 'A link cannot contain spaces.');

  const hasScheme = SCHEME.test(value) && !HOST_PORT.test(value);
  const url = hasScheme ? value : `https://${value.replace(/^\/+/, '')}`;

  if (/^https?:/i.test(url)) {
    let parsed: URL;
    try {
      parsed = new URL(url);
    } catch {
      throw new QrError('INVALID_URL', `Not a valid link: ${value}`);
    }
    const host = parsed.hostname;
    const isIp = /^\d{1,3}(\.\d{1,3}){3}$/.test(host) || host.startsWith('[');
    if (!(host.includes('.') || host === 'localhost' || isIp) || host.endsWith('.')) {
      throw new QrError('INVALID_URL', `Not a valid link: ${value}`);
    }
  }
  return url;
}
