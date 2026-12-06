#!/usr/bin/env node
/**
 * Turns the static export (`out/`, from `next build`) into a Cloudflare Pages site:
 * - English, the default language, is served without prefix: out/en/** moves to the root,
 *   and /en, /en/* redirect there (_redirects);
 * - each language keeps its own 404.html, which Pages serves for a missing URL below it;
 * - _headers carries the security headers of lib/security.ts (+ noindex outside production),
 *   and long caching for hashed assets;
 * - _routes.json runs the language Function (functions/_middleware.ts) on unprefixed pages only;
 * - sw.js, the offline worker (lib/offline/sw.ts), keeps the site's JavaScript and CSS.
 * Run by `pnpm build`, after `next build`.
 */
import { createHash } from 'node:crypto';
import { cp, readdir, readFile, rename, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { DEFAULT_LOCALE, LOCALE_CODES } from '../i18n/config.ts';
import { serviceWorkerSource } from '../lib/offline/sw.ts';
import { pageHeaders } from '../lib/security.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'out');
const exists = (p: string) =>
  stat(p).then(
    () => true,
    () => false,
  );

if (!(await exists(path.join(out, DEFAULT_LOCALE)))) {
  console.error('pages-build: out/ not found or already processed. Run `next build` first.');
  process.exit(1);
}

// 1. English at the root: out/en/** → out/**, out/en.html → out/index.html.
await cp(path.join(out, DEFAULT_LOCALE), out, { recursive: true });
for (const ext of ['html', 'txt']) {
  const file = path.join(out, `${DEFAULT_LOCALE}.${ext}`);
  if (await exists(file)) await rename(file, path.join(out, `index.${ext}`));
}
await rm(path.join(out, DEFAULT_LOCALE), { recursive: true });

// 2. Localized 404 pages: app/[locale]/404 exports <locale>/404.html; Pages looks for the
// nearest 404.html. The English one (now 404.html at the root) replaces the generic export.
for (const locale of LOCALE_CODES) {
  if (locale === DEFAULT_LOCALE) continue;
  if (!(await exists(path.join(out, locale, '404.html')))) {
    console.error(`pages-build: ${locale}/404.html is missing.`);
    process.exit(1);
  }
}

// 3. Headers.
const rule = (pattern: string, headers: Array<{ key: string; value: string }>) =>
  `${pattern}\n${headers.map((h) => `  ${h.key}: ${h.value}`).join('\n')}\n`;
await writeFile(
  path.join(out, '_headers'),
  [
    rule('/*', pageHeaders()),
    // The pages.dev addresses serve the same site: only the custom domain may be indexed.
    rule('https://:project.pages.dev/*', [{ key: 'X-Robots-Tag', value: 'noindex' }]),
    rule('https://:version.:project.pages.dev/*', [{ key: 'X-Robots-Tag', value: 'noindex' }]),
    // The offline worker must be checked for updates on every visit.
    rule('/sw.js', [{ key: 'Cache-Control', value: 'no-cache' }]),
    rule('/_next/static/*', [
      { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
    ]),
  ].join(''),
);

// 4. Redirects: the default language has no prefix.
await writeFile(
  path.join(out, '_redirects'),
  `/${DEFAULT_LOCALE} / 301\n/${DEFAULT_LOCALE}/* /:splat 301\n`,
);

// 5. Offline worker: the hashed JavaScript and CSS, named after their content.
const statics = (await readdir(path.join(out, '_next', 'static'), { recursive: true }))
  .filter((f) => /\.(js|css)$/.test(f))
  .map((f) => `/_next/static/${f.split(path.sep).join('/')}`)
  .sort();
const hash = createHash('sha256');
for (const file of statics) hash.update(file).update(await readFile(path.join(out, file)));
await writeFile(
  path.join(out, 'sw.js'),
  serviceWorkerSource({
    version: hash.digest('hex').slice(0, 16),
    precache: statics,
    locales: LOCALE_CODES.filter((l) => l !== DEFAULT_LOCALE),
  }),
);

// 6. Where the language Function runs: unprefixed pages only (free plan: 100k requests a day).
// Root files (robots.txt, sitemap.xml…) are excluded; the RSC payloads (*.txt) next to the English
// pages are too many for the 100-rule limit, and the Function lets any file through untouched.
const files = (await readdir(out)).filter((f) =>
  /\.(xml|svg|ico|png|json|webmanifest)$|^(robots|llms)\.txt$|^sw\.js$/.test(f),
);
await writeFile(
  path.join(out, '_routes.json'),
  `${JSON.stringify(
    {
      version: 1,
      include: ['/*'],
      exclude: [
        '/_next/*',
        '/icons/*',
        '/og/*',
        ...LOCALE_CODES.filter((l) => l !== DEFAULT_LOCALE).flatMap((l) => [`/${l}`, `/${l}/*`]),
        ...files.map((f) => `/${f}`),
      ],
    },
    null,
    2,
  )}\n`,
);

process.stdout.write('pages-build: out/ is ready for Cloudflare Pages.\n');
