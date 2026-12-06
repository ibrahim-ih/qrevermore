# QRevermore

**Beautiful QR codes that work forever. Free, private, no sign-up.**

[![CI](https://github.com/ibrahim-ih/qrevermore/actions/workflows/ci.yml/badge.svg?branch=develop)](https://github.com/ibrahim-ih/qrevermore/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](./LICENSE)
[![Site](https://img.shields.io/badge/site-qrevermore.com-047857.svg)](https://qrevermore.com)

QRevermore is a free QR code generator that runs entirely in the browser. Codes are static: the
content lives inside the code itself, so they keep working forever, with no redirect, no expiry
and no account. Nothing you type or upload (links, Wi-Fi passwords, contact cards, logos) leaves
your device.

**[Open QRevermore →](https://qrevermore.com)** · English, French, Spanish, German, Portuguese
and Arabic.

![The generator: a link with the restaurant template, its frame and the text under the code](docs/screenshots/generator.webp)

## Features

- **13 content types**: link, text, Wi-Fi, contact card (vCard), email, SMS, phone, WhatsApp,
  location, calendar event, social profiles, Google review and SEPA payment (EPC "GiroCode"),
  each with its own page.
- **Design**: colors and gradients, dot and corner shapes (rounded, dots, diamonds, bars,
  leaf…), a logo or an icon, a frame with a call to action, a line of text under the code,
  8 trade templates (restaurant, café, hotel, shop, event, real estate, salon, reviews) and
  styles saved on the device. Every design is checked: the preview tells you if it scans.
- **Downloads**: PNG, SVG, PDF and EPS, vector and print-ready, made on the device.
- **Print kits**: Wi-Fi card, table tent, business card and an A4 sheet of codes with cut lines,
  with print size guidance (width in cm, scanning distance, pixels at 300 DPI).
- **Bulk generator**: a CSV file (or a pasted list) to a ZIP of up to 500 codes.
- **Robustness test**: a simulated field test (far away, blurred, dim light, damaged), and a
  one-click removal of tracking parameters for a smaller, sturdier code.
- **QR code reader**: reads a photo, a screenshot or the camera, tells you what the code holds,
  warns about dynamic QR services that can stop working and about links that look like phishing.
- **Works offline** once visited (service worker), with no account and no tracking without
  consent.

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/print-kit.webp" alt="Print kit dialog: a table tent with its preview and print size guidance"></td>
    <td width="50%"><img src="docs/screenshots/reader.webp" alt="The QR code reader warning about a link that imitates PayPal"></td>
  </tr>
  <tr>
    <td align="center">Print kits with size guidance</td>
    <td align="center">Reader with a phishing warning</td>
  </tr>
</table>

<p align="center">
  <img src="docs/screenshots/mobile.webp" width="300" alt="The Wi-Fi QR code page on a phone, in dark mode">
</p>

## Stack

- **Web** (`apps/web`): Next.js 16 static export, React 19, Tailwind CSS 4, light and dark theme.
- **Languages**: English (default, no URL prefix), French, Spanish, German, Portuguese and Arabic
  (right-to-left), with a language switcher, a Cloudflare Pages Function that redirects a first
  visit to the browser language (never crawlers), and `pnpm i18n:check` in CI.
- **SEO**: sitemap with hreflang alternates, canonical URLs, `robots.txt`, JSON-LD, `llms.txt`,
  web app manifest, Open Graph image, noindex on staging and previews, Lighthouse in CI.
- **Security**: strict content security policy, HSTS, `nosniff`, no framing, permissions policy.
- **Privacy**: Google Analytics 4 only after consent (banner in every language, refusing as easy
  as accepting), cookieless visit counts with Cloudflare Web Analytics, both off until
  configured; optional Sentry error reports with scrubbing.
- **Legal pages**: privacy policy, terms and legal notice for a personal, non-commercial
  open-source project, in every language, with the name and contact as variables.
- **API** (`apps/api`): Fastify 5 with a job queue (in-process, or BullMQ on Redis), daily
  quotas per hashed IP, rate limits, signed expiring downloads, automatic cleanup and a Docker
  image. Off in the web app until `NEXT_PUBLIC_CLOUD_ENABLED=true`; until then the UI says server
  features are coming soon.
- **Quality**: TypeScript 6 strict, ESLint 9 (with an RTL-safe Tailwind rule), Prettier,
  Vitest with coverage thresholds, Playwright e2e and axe accessibility checks, a 225 KB gzipped
  JS budget, Husky, commitlint and lint-staged.
- **GitHub**: CI workflow, Dependabot, issue and pull request templates, labels and a setup script
  (`scripts/github-setup.sh`).

## Quick start

```bash
nvm use && corepack enable && pnpm install   # or: fnm use
cp .env.example .env
pnpm dev            # the site → http://localhost:3000
pnpm dev:all        # site + API (server features, v2) → http://localhost:4000/v1/health
```

## Scripts

| Script                         | What it does                                                                        |
| ------------------------------ | ----------------------------------------------------------------------------------- |
| `pnpm dev`                     | Runs the web app (:3000) in watch mode                                              |
| `pnpm dev:all`                 | Web app (:3000) and API (:4000), for server features                                |
| `pnpm build`                   | Builds every package (static site in `apps/web/out`, API bundle in `apps/api/dist`) |
| `pnpm lint`                    | ESLint on the whole repo (fails on warnings)                                        |
| `pnpm format` / `format:check` | Prettier write / check                                                              |
| `pnpm typecheck`               | `tsc --noEmit` in every package                                                     |
| `pnpm test`                    | Vitest unit and API integration tests (`test:coverage` with thresholds)             |
| `pnpm i18n:check`              | Same keys and arguments in every language, no unused key                            |
| `pnpm js-budget`               | Initial JavaScript of the landing pages under 225 KB gzipped (after `build`)        |
| `pnpm test:e2e`                | Playwright on the built site, served like Cloudflare Pages (after `build`)          |

Deployment (Cloudflare Pages, static export): [`docs/deploy.md`](docs/deploy.md).

## Project structure

```
apps/
  web/        Next.js app (static export) and the Pages Function for languages
  api/        Fastify API (src/app.ts builds the app, src/server.ts listens)
packages/
  qr/         QR engine: payload builders, encoding, SVG rendering, PNG, PDF and EPS export
  types/      shared API types and error codes
  config/     tsconfig and ESLint presets
docker/       API image, local compose stack and smoke test
docs/         deployment, security notes and README screenshots
```

## Conventions

- **Git Flow**: `develop` is the default branch; work happens on `feature/<issue>-<slug>`
  branches merged into `develop` by pull request; releases go through `release/<version>` into
  `main`, tagged `v<version>`.
- **Commits and PR titles** follow [Conventional Commits](https://www.conventionalcommits.org/)
  (`feat(web): …`), checked by commitlint in a Git hook and in CI.
- **RTL-safe styles**: ESLint rejects physical Tailwind utilities (`ml-*`, `pr-*`, `left-*`…) in
  the web app; use logical ones (`ms-*`, `pe-*`, `start-*`).
- **Languages**: UI strings live in `apps/web/messages/*.json`; `en.json` is the source of truth.
  Use `t('full.key')` from `useTranslations()` / `getTranslations()` without a namespace so
  `i18n:check` can find unused keys.
- **Install scripts**: pnpm only runs the build scripts of packages listed under `allowBuilds` in
  `pnpm-workspace.yaml`.

## Contributing

Bug reports, ideas and pull requests are welcome: see [CONTRIBUTING.md](CONTRIBUTING.md) and the
[code of conduct](CODE_OF_CONDUCT.md). Security issues: please follow [SECURITY.md](SECURITY.md)
and report them privately. Questions: [qrevermore.com/contact](https://qrevermore.com/contact).

## License

[MIT](./LICENSE).
