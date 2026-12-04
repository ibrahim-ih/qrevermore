# Security review (v1)

Review of the browser-only version of QRevermore (`NEXT_PUBLIC_CLOUD_ENABLED=false`), done before
v1.0.0. Re-run it before turning server features on.

## Threat model

Everything happens in the visitor's browser: no account, no server that receives content. What we
protect is therefore the visitor's own data on their device (Wi-Fi passwords, contact details,
logos), the integrity of the codes they download, and the site itself (no script injection, no
framing, no leak to third parties).

## Content Security Policy and headers

Set by `apps/web/lib/security.ts` (`_headers` on Cloudflare Pages, `next dev` headers locally),
checked by `lib/security.test.ts` and `e2e/security.spec.ts`.

| Directive                                                | Value                                | Why                                                                         |
| -------------------------------------------------------- | ------------------------------------ | --------------------------------------------------------------------------- |
| `default-src`                                            | `'self'`                             |                                                                             |
| `script-src`                                             | `'self' 'unsafe-inline'` + analytics | Static export: Next.js writes its RSC payload in inline scripts, no nonces. |
| `img-src`                                                | `'self' blob: data:`                 | Preview, thumbnails and logos are `data:`; downloads draw `blob:` images.   |
| `connect-src`                                            | `'self'` + analytics/Sentry when set | No third-party call unless configured.                                      |
| `worker-src`                                             | `'none'`                             | Removed in v1: no workers.                                                  |
| `media-src`                                              | `'none'`                             | Removed in v1: no media.                                                    |
| `object-src`, `frame-src`, `base-uri`, `frame-ancestors` | `'none'`                             |                                                                             |

Analytics origins are added only when configured: Google Tag Manager (`script-src`), Google
Analytics (`connect-src`, `img-src`) and Cloudflare Insights (`script-src`, `connect-src`).

`'wasm-unsafe-eval'` (from the starter) was removed: the decoder (jsQR) is plain JavaScript. Other
headers: HSTS (HTTPS deploys), `nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`,
`X-Frame-Options: DENY`, `Cross-Origin-Opener-Policy: same-origin`, a restrictive
`Permissions-Policy` (camera, microphone, geolocation… off).

## Where user input goes

| Input                     | Where it ends up                                | Protection                                                                                                                        |
| ------------------------- | ----------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Form fields               | React inputs, payload builders                  | React escapes text; builders escape their formats (Wi-Fi `\ ; , : "`, vCard/iCalendar `\ , ;` and line breaks, percent-encoding). |
| Content in the SVG        | Never: the SVG only holds modules               | The accessible label and the frame text are XML-escaped (`svg.ts`).                                                               |
| Colors                    | SVG attributes                                  | Only `#rgb`, `#rrggbb`, `#rrggbbaa` accepted (`INVALID_COLOR` otherwise).                                                         |
| Uploaded logo (incl. SVG) | Drawn through `<img>` and a canvas, kept as PNG | An SVG loaded as an image runs no script and loads nothing; only pixels are kept. The renderer accepts only `data:image/(png      | jpeg | webp);base64` (`INVALID_LOGO`). |
| Preview                   | `<img src="data:image/svg+xml,…">`              | An image context: scripts in it would not run, and there are none.                                                                |
| Design link (`#d=…`)      | Decoded on load                                 | Field-by-field validation against the defaults (types, enums, hex colors, ranges); anything else is dropped.                      |
| Recent codes              | IndexedDB, same origin                          | Read back only by our page; cleared by "Clear history".                                                                           |
| File names                | `download` attribute                            | Slugified to `[a-z0-9-]`.                                                                                                         |
| JSON-LD                   | `<script type="application/ld+json">`           | Built from our own copy; `<` escaped (`serializeJsonLd`).                                                                         |

The only `dangerouslySetInnerHTML` uses are the JSON-LD above and the theme script (a constant).

## Privacy

- Nothing typed or uploaded is sent anywhere; e2e tests watch for CSP violations while making and
  downloading codes.
- Google Analytics is loaded only after the visitor accepts (`components/ConsentBanner.tsx`,
  `lib/consent.ts`); refusing or withdrawing removes the `_ga` cookies. Google signals and ad
  personalization are off. Cloudflare Web Analytics counts visits without cookies.
- Analytics events carry only the type, the format, whether a logo is used, the preset, the
  scan-check reason and language changes (`lib/analytics.ts`). Page URLs are sent without their
  fragment and with `utm_*` parameters only, so design links never reach Google.
- Design links leave out the Wi-Fi password and the logo (`lib/generator/link.ts`, unit-tested).
- The recent-codes history stays on the device, including Wi-Fi passwords of downloaded codes: it
  is mentioned in the privacy policy and can be cleared in one click.

## Dependencies

`pnpm audit --prod`: no known vulnerabilities (2026-12-03). Dependabot is on (minor and patch
grouped). Frontend runtime dependencies: Next.js, React, next-intl, lucide-react, uqr, jsqr (loaded
on demand), Sentry (only when configured).

## Abuse

Static codes can point anywhere, like any QR generator: the terms forbid codes that lead to
scams, malware or phishing. URL reputation checks belong to v2 dynamic codes (open decision 5).

## Before v2

Server features will need their own review: the API's CSP origin, rate limits, secrets, edit
tokens stored hashed, and redirect-domain hardening (spec section 10).
