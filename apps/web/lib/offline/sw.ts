/**
 * Offline mode: the service worker that scripts/pages-build.ts writes to out/sw.js.
 *
 * - The site's JavaScript and CSS (hashed, immutable) are stored when the worker installs, so the
 *   tools work offline, lazy parts included (print kits, the reader, the robustness test).
 * - Pages are network first: a visited page, and the tool pages the site asks to keep (`warm`
 *   message), are stored and served when the network fails, else the home page of the language.
 * - Each build has its own caches; the previous ones are removed when the new worker takes over.
 * Nothing is sent anywhere: the worker only talks to the site's own origin.
 */

export interface WorkerOptions {
  /** Changes with every build: names the caches. */
  version: string;
  /** Absolute paths stored at install (/_next/static/…). */
  precache: readonly string[];
  /** Locale prefixes ("fr"…), to fall back to the right home page. */
  locales: readonly string[];
}

/** The page cache key: no query, hash or trailing slash ("/fr/batch?x=1" → "/fr/batch"). */
export function pageKey(href: string, origin: string): string {
  const url = new URL(href, origin);
  return url.pathname.replace(/(.)\/+$/, '$1').replace(/\.html$/, '') || '/';
}

/** Home page of the language of a path: "/fr/batch" → "/fr", "/batch" → "/". */
export function homeOf(path: string, locales: readonly string[]): string {
  const first = path.split('/')[1] ?? '';
  return locales.includes(first) ? `/${first}` : '/';
}

/** The worker's source, a classic script with no imports. */
export function serviceWorkerSource({ version, precache, locales }: WorkerOptions): string {
  return `/* QRevermore offline worker, generated at build. */
'use strict';
const VERSION = ${JSON.stringify(version)};
const STATIC = 'qrevermore-static-' + VERSION;
const PAGES = 'qrevermore-pages-' + VERSION;
const PRECACHE = ${JSON.stringify(precache)};
const LOCALES = ${JSON.stringify(locales)};
const pageKey = ${pageKey.toString()};
const homeOf = ${homeOf.toString()};

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(STATIC)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('qrevermore-') && key !== STATIC && key !== PAGES)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

/** Stores a page answer, unless it was redirected (the language redirect varies per visitor). */
async function keep(href, response) {
  if (!response.ok || response.redirected || response.type !== 'basic') return;
  const cache = await caches.open(PAGES);
  await cache.put(pageKey(href, self.location.origin), response);
}

async function page(request) {
  try {
    const response = await fetch(request);
    await keep(request.url, response.clone());
    return response;
  } catch (error) {
    const cache = await caches.open(PAGES);
    const path = pageKey(request.url, self.location.origin);
    const hit = (await cache.match(path)) || (await cache.match(homeOf(path, LOCALES)));
    if (hit) return hit;
    return new Response(
      '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width">' +
        '<title>Offline</title><p style="font:16px system-ui;margin:2rem">You are offline. ' +
        'Open QRevermore once online to use it offline.</p>',
      { status: 503, headers: { 'content-type': 'text/html; charset=utf-8' } },
    );
  }
}

async function asset(request) {
  const hit = await caches.match(request);
  if (hit) return hit;
  const response = await fetch(request);
  if (response.ok) {
    const cache = await caches.open(STATIC);
    await cache.put(request, response.clone());
  }
  return response;
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/_next/static/')) event.respondWith(asset(request));
  else if (request.mode === 'navigate') event.respondWith(page(request));
});

// The site asks to keep its tool pages, so they open offline before being visited.
self.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || data.type !== 'warm' || !Array.isArray(data.paths)) return;
  event.waitUntil(
    Promise.all(
      data.paths
        .filter((path) => typeof path === 'string' && path.startsWith('/'))
        .slice(0, 10)
        .map((path) =>
          fetch(path, { credentials: 'same-origin' })
            .then((response) => keep(new URL(path, self.location.origin).href, response))
            .catch(() => undefined),
        ),
    ),
  );
});
`;
}
