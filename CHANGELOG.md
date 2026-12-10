# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.3.1] - 2026-12-10

### Fixed

- The language menu and the "back to English" link point at the English page itself instead of
  a `/en/...` address that only redirects (#66).

## [1.3.0] - 2026-12-06

### Added

- Design: diamond and bar dots, leaf corners, a line of text under the code, 8 trade templates
  (restaurant, café, hotel, shop, event, real estate, salon, reviews) and styles saved on the
  device.
- Print kits: Wi-Fi card, table tent, business card and A4 sheet with cut lines, as vector PDFs
  made on the device, with print size guidance (cm, scanning distance, pixels at 300 DPI).
- Bulk generator (`/batch`, six languages): a CSV file or a pasted list to a ZIP of up to 500
  codes in PNG, SVG or PDF.
- Robustness test (far away, blurred, dim light, damaged) and removal of tracking parameters.
- Phishing warning in the reader: look-alike names, brands on other domains, hidden
  destinations, risky domain endings; checked on the device.
- Offline mode: a service worker keeps the site's scripts and the tool pages.
- Contact page by reason (scan problem, bug, idea, security, other), README screenshots,
  contributing guide and code of conduct.

### Changed

- The content security policy allows a worker from the site itself (`worker-src 'self'`).

## [1.2.0] - 2026-12-06

### Added

- Design: gradient on the dots (linear at 0°, 45°, 90° or 135°, or radial), and separate
  shapes and colors for the corner frames and their centers.
- PDF and EPS downloads that keep the full design (colors, gradient, shapes, logo, frame and its
  text, Arabic included), vector and with no dependency, for print shops.
- QR code reader (`/qr-code-reader`, six languages): reads a photo, a pasted screenshot or the
  camera on the device, says what the code holds, and warns when it goes through a dynamic QR
  service or a link shortener that can stop it working, with a way to make a static
  replacement.
- Three content types, each with its page in six languages: SEPA payment (EPC QR code,
  "GiroCode", IBAN checked), Google review (from a Place ID or a review link) and social media
  profiles (Instagram, Facebook, TikTok, YouTube, LinkedIn, X, Telegram).
- Frame calls to action to follow, review and pay; the reader link in the header and footer.

### Changed

- The camera is allowed on this site only (`Permissions-Policy: camera=(self)`), for the reader.
- The initial JavaScript budget of the landing pages is 225 KB gzipped (was 220 KB).

## [1.1.0] - 2026-12-04

### Added

- Google Analytics 4, loaded only after the visitor accepts in a consent banner (six languages,
  refusing as easy as accepting, answer kept six months, "Cookie settings" in the footer).
  Google signals and ad personalization are off; refusing removes the cookies.
- Cloudflare Web Analytics: cookieless visit counts, including visitors who refuse Google
  Analytics.
- Deployment docs for analytics, Google Search Console, Bing Webmaster Tools and Crawler Hints.

### Changed

- The privacy policy describes the analytics cookies, the consent and the new providers, in
  every language.

### Removed

- The Umami and Plausible integrations.

## [1.0.0] - 2026-12-04

First public version of QRevermore: a free QR code generator that runs in the browser, with
static codes that never expire.

### Added

- Project setup: workspace, web app, API skeleton, CI, languages, SEO, legal pages.
- QR engine (`packages/qr`): payload builders for links, text, Wi-Fi and vCard, SVG rendering
  and PNG export, all in the browser.
- QR generator on the home page: type picker, one form per type, live preview, PNG and SVG
  downloads, in six languages.
- Brand and design system: emerald accent, logo (a QR finder pattern holding the infinity
  sign), app icons, paper-like preview card, light and dark themes.
- Customize panel: eight presets, colors with a contrast check, logo upload or built-in icons
  (rasterized on the device), dot and corner shapes, error correction, margin and PNG size.
- Scan check: every code is read back on the device; designs that may not scan get a warning
  and a one-click fix that is verified to work.
- Six more content types (email, SMS, phone, WhatsApp, location, event) and an optional frame
  with a translated call to action.
- Copy the image, share it (phones), copy a link to the design (without the Wi-Fi password or
  the logo), and the last 10 downloaded codes kept on the device.
- A page per content type in six languages (`/wifi`, `/fr/wifi`…) with how-to, tips and FAQ,
  structured data and its own Open Graph image, and a contact page.
- Four guides in six languages: print size, colors that scan, static vs dynamic codes, Wi-Fi
  QR code security.

### Changed

- Privacy policy and terms describe the QR generator: codes made on the device, local history,
  design links, the exact analytics events, no codes leading to scams.

### Security

- Stricter content security policy (no WebAssembly, workers or media) and a documented review
  (`docs/security.md`).

[Unreleased]: https://github.com/ibrahim-ih/qrevermore/compare/v1.3.1...develop
[1.3.1]: https://github.com/ibrahim-ih/qrevermore/compare/v1.3.0...v1.3.1
[1.3.0]: https://github.com/ibrahim-ih/qrevermore/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/ibrahim-ih/qrevermore/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/ibrahim-ih/qrevermore/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/ibrahim-ih/qrevermore/releases/tag/v1.0.0
