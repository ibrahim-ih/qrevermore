import { expect, test } from '@playwright/test';

/** JSON-LD blocks of a page, flattened. */
function jsonLd(html: string) {
  return [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].flatMap(
    ([, json]) => {
      const data: unknown = JSON.parse(json ?? 'null');
      return Array.isArray(data) ? data : [data];
    },
  ) as Array<{ '@context': string; '@type': string }>;
}

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('the home page is complete as static HTML', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle('QRevermore — Free QR code generator, codes never expire');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Free QR code generator: codes that work forever',
    );
    await expect(page.getByRole('textbox', { name: 'Website or link' })).toBeVisible();
    for (const h2 of ['How does it work?', 'Frequently asked questions']) {
      await expect(page.getByRole('heading', { level: 2, name: h2 })).toBeVisible();
    }
    await expect(page.getByText('Do these QR codes expire?')).toBeVisible();
  });

  test('pages link to each other with plain links (crawlable)', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Privacy' }).click();
    await expect(page).toHaveURL(/\/privacy$/);
    await page.getByRole('link', { name: 'QRevermore home' }).click();
    await expect(page).toHaveURL(/\/$/);
  });
});

test('every page has valid structured data, a canonical URL and its alternates', async ({
  request,
}) => {
  for (const path of ['/', '/fr', '/ar/privacy', '/terms']) {
    const html = await (await request.get(path)).text();
    const blocks = jsonLd(html);
    expect(
      blocks.every((b) => b['@context'] === 'https://schema.org'),
      path,
    ).toBe(true);
    expect(
      blocks.map((b) => b['@type']),
      path,
    ).toContain('Organization');
    expect(html, path).toMatch(/<link rel="canonical" href="[^"]+"/);
    expect(html, path).toContain('hrefLang="x-default"');
  }
  const home = jsonLd(await (await request.get('/')).text()).map((b) => b['@type']);
  expect(home.sort()).toEqual(['FAQPage', 'Organization', 'WebApplication']);
});

test('translated pages are written in their language, with every alternate', async ({ page }) => {
  await page.goto('/fr');
  await expect(page).toHaveTitle('QRevermore — Générateur de QR code gratuit et permanent');
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
  await expect(page.getByRole('heading', { level: 2, name: 'Questions fréquentes' })).toBeVisible();
  for (const lang of ['en', 'fr', 'es', 'de', 'pt', 'ar', 'x-default']) {
    await expect(page.locator(`link[rel="alternate"][hreflang="${lang}"]`)).toHaveCount(1);
  }
  await page.goto('/ar');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
});

test('unknown pages are 404 in their language', async ({ page, request }) => {
  for (const url of ['/nope', '/de/nope', '/fr/a/b']) {
    expect((await request.get(url)).status(), url).toBe(404);
  }
  await page.goto('/de/nope');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Seite nicht gefunden');
});

test('the home page says the codes are free, static and private', async ({ page }) => {
  await page.goto('/');
  await expect(
    page.getByText('Made on your device: nothing is uploaded.').filter({ visible: true }),
  ).toBeVisible();
  await expect(page.getByText(/Dynamic codes .* are coming soon/)).toBeVisible();
});

test('staging is never indexed', async ({ request }) => {
  // The e2e build runs with NEXT_PUBLIC_ENV unset, i.e. "development": like staging.
  const page = await request.get('/');
  expect(page.headers()['x-robots-tag']).toBe('noindex, nofollow');
  expect(await page.text()).toContain('<meta name="robots" content="noindex, nofollow"/>');
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toMatch(/User-Agent: \*\s+Disallow: \//);
});

test('sitemap, llms.txt and the Open Graph image', async ({ request, page }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap).toContain('<loc>http://localhost:3000/</loc>');
  expect(sitemap).toContain('hreflang="ar" href="http://localhost:3000/ar"');
  expect(sitemap).toContain('<loc>http://localhost:3000/fr/privacy</loc>');
  expect(sitemap).toMatch(/<lastmod>\d{4}-\d{2}-\d{2}/);

  const llms = await request.get('/llms.txt');
  expect(llms.headers()['content-type']).toContain('text/plain');
  const text = await llms.text();
  expect(text).toContain('# QRevermore');
  expect(text).toContain('[Privacy policy](http://localhost:3000/privacy)');

  const og = await request.get('/og.png');
  expect(og.status()).toBe(200);
  expect(og.headers()['content-type']).toBe('image/png');
  await page.goto('/fr');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    'http://localhost:3000/og.png',
  );
});

test('the logo is served as favicon, touch icon and app icons', async ({ request, page }) => {
  for (const [url, type] of [
    ['/icon.svg', 'image/svg+xml'],
    ['/favicon.ico', 'image/'],
    ['/apple-icon.png', 'image/png'],
    ['/icons/icon-192.png', 'image/png'],
    ['/icons/icon-512.png', 'image/png'],
    ['/icons/maskable-512.png', 'image/png'],
  ] as const) {
    const res = await request.get(url);
    expect(res.status(), url).toBe(200);
    expect(res.headers()['content-type'], url).toContain(type);
  }
  const manifest = (await (await request.get('/manifest.webmanifest')).json()) as {
    name: string;
    icons: Array<{ src: string; purpose?: string }>;
  };
  expect(manifest.name).toBe('QRevermore');
  expect(manifest.icons.map((i) => i.src)).toContain('/icons/maskable-512.png');
  await page.goto('/');
  await expect(page.locator('link[rel="icon"][type="image/svg+xml"]')).toHaveCount(1);
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute('href', /apple-icon/);
  await expect(page.locator('link[rel="manifest"]')).toHaveCount(1);
});

test('pages load without errors', async ({ page }) => {
  for (const path of ['/', '/fr', '/ar', '/privacy', '/fr/legal']) {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(path);
    await page.waitForLoadState('networkidle');
    expect(errors, path).toEqual([]);
    page.removeAllListeners('pageerror');
  }
});
