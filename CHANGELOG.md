# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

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

[Unreleased]: https://github.com/ibrahim-ih/qrevermore/compare/v1.1.0...develop
[1.1.0]: https://github.com/ibrahim-ih/qrevermore/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/ibrahim-ih/qrevermore/releases/tag/v1.0.0
