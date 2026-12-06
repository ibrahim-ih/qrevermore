# Deploying the web app on Cloudflare Pages

The site is fully static: QR codes are made in the browser, and server features are off
(`NEXT_PUBLIC_CLOUD_ENABLED=false`). It runs on the free plan of Cloudflare Pages; the only cost
is the domain (`qrevermore.com`). Repository: `ibrahim-ih/qrevermore`.

## Order of the steps

1. Buy `qrevermore.com` (Cloudflare Registrar sells at cost and puts the DNS on Cloudflare
   directly, which makes step 3 automatic).
2. Connect the repository (section 1) and set the variables. The first build is the preview of
   `develop`: the staging site.
3. Give `develop` its alias `staging.<project>.pages.dev` (section 2) and test on real phones
   over HTTPS: copy, share and design links need it.
4. Add the domain and the `www` redirect (section 3), Email Routing (section 4).
5. Production comes from `main`, which only gets the app with the v1.0.0 release (`release/1.0.0`
   → `main`). Then: checks of section 5, analytics (section 6), search engines (section 7).

## What the build produces

`pnpm --filter @qrevermore/web build` runs `next build` (static export, `output: 'export'`), then
`scripts/pages-build.ts`, which turns `apps/web/out/` into a Pages site:

| File                         | Role                                                                                                                                                                         |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `*.html`, `_next/`, `og.png` | The pages (English at the root, other languages under `/fr`, `/es`…), assets and the Open Graph image.                                                                       |
| `<locale>/404.html`          | "Page not found" in each language. Pages serves the nearest one.                                                                                                             |
| `_headers`                   | Security headers from `lib/security.ts` (CSP, HSTS, `nosniff`, referrer and permissions policies, no framing). Outside production it adds `X-Robots-Tag: noindex, nofollow`. |
| `_redirects`                 | `/en` and `/en/*` → the unprefixed English URLs (301).                                                                                                                       |
| `_routes.json`               | Runs the language Function on unprefixed pages only.                                                                                                                         |
| `functions/_middleware.ts`   | The Pages Function: redirects a first visit to the browser language (or the saved choice) on unprefixed URLs. Crawlers are never redirected.                                 |

To check it locally like Pages does: `pnpm --filter @qrevermore/web start` (serves `out/` with
the same rules and runs the Function). The e2e tests and Lighthouse use the same server.

## 1. Connect the repository

In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**, choose
`ibrahim-ih/qrevermore`.

| Setting                | Value                                                                                                  |
| ---------------------- | ------------------------------------------------------------------------------------------------------ |
| Production branch      | `main`                                                                                                 |
| Framework preset       | None                                                                                                   |
| Root directory         | `apps/web`                                                                                             |
| Build command          | `cd ../.. && corepack enable && pnpm install --frozen-lockfile && pnpm --filter @qrevermore/web build` |
| Build output directory | `out`                                                                                                  |

The root directory makes Pages find `functions/` (the language redirect) next to `out/`.

### Environment variables

Set them under **Settings → Environment variables**, separately for Production and Preview.

| Variable                     | Production                | Preview (staging)        |
| ---------------------------- | ------------------------- | ------------------------ |
| `NODE_VERSION`               | `24`                      | `24`                     |
| `NEXT_PUBLIC_ENV`            | `production`              | `staging`                |
| `NEXT_PUBLIC_SITE_URL`       | `https://qrevermore.com`  | `https://qrevermore.com` |
| `NEXT_PUBLIC_CLOUD_ENABLED`  | `false`                   | `false`                  |
| `NEXT_PUBLIC_RELEASE`        | the release tag, optional | optional                 |
| `NEXT_PUBLIC_BRAND_NAME`     | `QRevermore` (optional)   | same                     |
| `NEXT_PUBLIC_CONTACT_EMAIL`  | `contact@qrevermore.com`  | same                     |
| `NEXT_PUBLIC_REPOSITORY_URL` | optional                  | same                     |

The brand variables default to the values in `apps/web/lib/brand.ts`; set them only to override.

Analytics: see [section 6](#6-audience-measurement). Sentry (`NEXT_PUBLIC_SENTRY_DSN`) stays empty until
it is set up; see `.env.example`.

## 2. Previews are staging

Every branch and pull request gets a preview URL (`<hash>.<project>.pages.dev`). Built with
`NEXT_PUBLIC_ENV=staging`, previews are never indexed:

- `X-Robots-Tag: noindex, nofollow` on every response;
- `<meta name="robots" content="noindex">` on every page;
- `robots.txt` disallows everything.

`develop` can be given a fixed preview alias in **Settings → Builds → Branch deployments**, to
serve as `staging`.

## 3. Domain

1. **Custom domains → Set up a domain**: `qrevermore.com`. When the domain is on Cloudflare, the
   DNS record is created automatically.
2. Add `www.qrevermore.com` the same way, then redirect it to the apex: **Rules → Redirect
   Rules** (zone `qrevermore.com`), "Redirect from WWW to root" template, 301, keep the query
   string.
3. **SSL/TLS**: mode Full (strict), "Always Use HTTPS" on. HSTS is already sent by `_headers`;
   don't turn on HSTS _preload_ without deciding it first (it can't easily be undone).

## 4. E-mail

`contact@qrevermore.com` (legal pages, privacy requests, `SECURITY.md`): **Email → Email
Routing**, free, forwards it to a personal address.

## 5. After the first production deploy

- Check the headers on https://securityheaders.com (expected: A).
- Run Lighthouse on `/`, `/fr/wifi` and a guide (expected: 100 for SEO, 95+ elsewhere).
- Scan a Wi-Fi code and a contact card with an iPhone and an Android phone, and try copy, share
  and a design link on iOS Safari and Android Chrome.
- Search engines: see [section 7](#7-search-engines).

## 6. Audience measurement

Two services, both switched on by Cloudflare Pages variables in **Settings → Variables and
secrets → Production** (not Preview, so staging visits don't count), then a production redeploy
(the variables are read at build time). Each one is added to the CSP and to the privacy
policy's table of providers only when its variable is set.

| Variable                         | Value                                     |
| -------------------------------- | ----------------------------------------- |
| `NEXT_PUBLIC_GA_ID`              | the GA4 measurement ID (`G-…`)            |
| `NEXT_PUBLIC_CF_ANALYTICS_TOKEN` | the Cloudflare Web Analytics beacon token |

### Cloudflare Web Analytics (every visit, no cookie)

**Analytics & Logs → Web Analytics → Add a site** → `qrevermore.com`, **manual setup** (not
automatic injection, which would load the beacon twice). Copy the `token` from the snippet.
It counts visits, pages, referrers, countries and Core Web Vitals without cookies, so it needs
no consent and also counts visitors who refuse Google Analytics.

### Google Analytics 4 (with consent)

1. **analytics.google.com → Admin → Create → Property** "QRevermore", time zone Paris, then a
   **Web** data stream for `https://qrevermore.com`. Copy the **Measurement ID**.
2. In the data stream, **Enhanced measurement**: keep it on, but open its settings and turn off
   **Page changes based on browser history events** (the site sends its own page views, without
   the `#` part of the address) and **Form interactions**.
3. **Admin → Data collection and modification → Data collection**: leave **Google signals** off.
   **Data retention**: 14 months.
4. **Admin → Product links → Search Console links**: link the Search Console property (section 7).

Nothing is loaded before the visitor accepts in the banner. Refusing (or "Cookie settings" in the
footer, then refusing) removes the `_ga` cookies. The answer is stored in `localStorage` for six
months. Cookies last 13 months at most.

Events (in GA4: **Reports → Engagement → Events**; register the properties as custom dimensions
in **Admin → Custom definitions** to break them down):

| Event               | Properties                                                             | When                                                    |
| ------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------- |
| `page_view`         | page without `#…` and with `utm_*` only, referrer, language            | every page                                              |
| `qr_type_selected`  | `type`                                                                 | a content type is picked                                |
| `qr_downloaded`     | `type`, `format` (`png` / `svg` / `pdf` / `eps`), `has_logo`, `preset` | a code is downloaded                                    |
| `scan_check_failed` | `reason` (`unreadable` / `lowContrast` / `inverted`), `fixable`        | the scan check warns about a design                     |
| `kit_downloaded`    | `kit` (`wifi-card` / `table-tent` / `business-card` / `sheet`), `type` | a printable kit is downloaded                           |
| `batch_downloaded`  | `count`, `format` (`png` / `svg` / `pdf`)                              | a ZIP of codes is downloaded from `/batch`              |
| `language_changed`  | `from`, `to`, `method` (`button` / `auto`)                             | language menu, or the automatic redirect on first visit |
| `cloud_job`         | `task`, `status` (`done` / `error`), `ms`                              | a server job ends (server features on, v2)              |

Mark `qr_downloaded` as a **key event** (Admin → Events): it is the site's conversion. Add your
own events to the `AnalyticsEvent` type in `apps/web/lib/analytics.ts`: names, counts and codes
only, never user content.

## 7. Search engines

1. **Google Search Console** → Add property → **Domain** `qrevermore.com` → verify with the DNS
   TXT record (Cloudflare can add it in one click from Search Console). Then **Sitemaps** →
   `https://qrevermore.com/sitemap.xml`, and **URL inspection → Request indexing** for the home
   page in each language and the main type pages.
2. **Bing Webmaster Tools** → **Import from Google Search Console** (sites and sitemaps come
   over). Bing also feeds DuckDuckGo, Yahoo and Ecosia.
3. **Cloudflare → Caching → Configuration → Crawler Hints**: on. Cloudflare then tells IndexNow
   search engines (Bing, Yandex, Seznam, Naver) when pages change.

## Limits of the free plan (as of December 2026)

- 500 builds a month; 20,000 files and 25 MiB per file per deployment.
- Static requests are unlimited. The language Function counts toward the Workers free quota
  (100,000 requests a day): `_routes.json` keeps it off assets and prefixed pages, and the
  English pages redirect only on a first visit.

## Server features (API)

The API (`apps/api`, Docker image `docker/api.Dockerfile`) isn't deployed by default. To turn
server features on: deploy the API (any container host, with Redis for the BullMQ queue and a
random `SIGNING_SECRET`), set `NEXT_PUBLIC_CLOUD_ENABLED=true` and `NEXT_PUBLIC_API_URL` in
Pages, set the API's `CORS_ORIGINS` to the site's origin, and add the API host to
`apps/web/lib/legal.ts` (it is listed as "to be completed" until then).
