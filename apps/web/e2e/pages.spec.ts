import { expect, test } from '@playwright/test';

/** JSON-LD types of a page. */
async function jsonLdTypes(html: string) {
  return [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)]
    .flatMap(([, json]) => {
      const data: unknown = JSON.parse(json ?? 'null');
      return Array.isArray(data) ? data : [data];
    })
    .map((block) => (block as { '@type': string })['@type'])
    .sort();
}

test.describe('type pages without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('a type page is complete static HTML', async ({ page }) => {
    await page.goto('/wifi');
    await expect(page).toHaveTitle('Free Wi-Fi QR code generator | QRevermore');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Wi-Fi QR code');
    await expect(page.getByRole('radio', { name: 'Wi-Fi' })).toBeChecked();
    await expect(
      page.getByRole('heading', { level: 2, name: 'How do I make a Wi-Fi QR code?' }),
    ).toBeVisible();
    await expect(
      page.locator('dt', { hasText: 'Is it safe to share Wi-Fi with a QR code?' }),
    ).toBeVisible();
    // Internal links to the other types, crawlable.
    await page.getByRole('link', { name: 'Contact QR code' }).click();
    await expect(page).toHaveURL(/\/vcard$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Contact card QR code (vCard)',
    );
  });

  test('type pages are written in their language', async ({ page }) => {
    await page.goto('/fr/event');
    await expect(page).toHaveTitle('QR code gratuit pour ajouter un événement | QRevermore');
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
    await page.goto('/ar/whatsapp');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('رمز QR لواتساب');
  });
});

test('the generator on a type page starts on that type', async ({ page }) => {
  await page.goto('/fr/event');
  // Typing before the page is interactive would be lost on slow machines.
  await page.locator('[data-generator][data-interactive]').waitFor();
  await expect(page.getByRole('radio', { name: 'Événement' })).toBeChecked();
  await page.getByRole('textbox', { name: 'Nom de l’événement' }).fill('Soirée');
  await page.getByLabel('Début').fill('2026-12-24T19:30');
  await expect(page.getByTestId('scan-badge')).toHaveText('Vérifié : il se scanne.', {
    timeout: 10_000,
  });
});

test('type pages carry structured data, alternates and their own Open Graph image', async ({
  request,
}) => {
  const html = await (await request.get('/es/vcard')).text();
  expect(await jsonLdTypes(html)).toEqual([
    'BreadcrumbList',
    'FAQPage',
    'HowTo',
    'Organization',
    'WebApplication',
  ]);
  expect(html).toMatch(/<link rel="canonical" href="[^"]*\/es\/vcard"/);
  expect(html).toMatch(/hrefLang="ar" href="[^"]*\/ar\/vcard"/);
  expect(html).toMatch(/<meta property="og:image" content="[^"]*\/og\/vcard\.png"/);

  const og = await request.get('/og/vcard.png');
  expect(og.status()).toBe(200);
  expect(og.headers()['content-type']).toBe('image/png');
});

test('the sitemap and llms.txt list the type pages and the contact page', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const path of ['/wifi', '/fr/wifi', '/ar/event', '/contact', '/de/contact']) {
    expect(sitemap).toContain(`<loc>http://localhost:3000${path}</loc>`);
  }
  const llms = await (await request.get('/llms.txt')).text();
  expect(llms).toContain('## QR codes by type');
  expect(llms).toContain('[Wi-Fi QR code](');
  expect(llms).toContain('[Contact](');
});

test('unknown types are 404', async ({ request }) => {
  for (const url of ['/barcode', '/fr/pdf'])
    expect((await request.get(url)).status(), url).toBe(404);
});

test('the contact page offers email and GitHub, in every language', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('contentinfo').getByRole('link', { name: 'Contact' }).click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Contact us');
  await expect(page.getByRole('link', { name: 'Write an email' })).toHaveAttribute(
    'href',
    'mailto:contact@qrevermore.com',
  );
  await expect(page.getByRole('link', { name: 'Email about a scan problem' })).toHaveAttribute(
    'href',
    'mailto:contact@qrevermore.com?subject=A%20QR%20code%20that%20won%E2%80%99t%20scan',
  );
  await expect(page.getByRole('link', { name: 'Report a bug' })).toHaveAttribute(
    'href',
    'https://github.com/ibrahim-ih/qrevermore/issues/new?template=bug.yml',
  );
  await expect(page.getByRole('link', { name: 'Report privately' })).toHaveAttribute(
    'href',
    'https://github.com/ibrahim-ih/qrevermore/security/advisories/new',
  );
  await page.getByRole('link', { name: 'QR code reader' }).last().click();
  await expect(page).toHaveURL(/\/qr-code-reader$/);
  await page.goto('/ar/contact');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('اتصل بنا');
});

test('guides answer first, link to each other and to the generator', async ({ page, request }) => {
  await page.goto('/');
  await page.getByRole('contentinfo').getByRole('link', { name: 'Guides' }).click();
  await expect(page).toHaveURL(/\/guides$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('QR code guides');
  await page.getByRole('link', { name: 'Is it safe to share Wi-Fi with a QR code?' }).click();
  await expect(page).toHaveURL(/\/guides\/wifi-security$/);
  await expect(page).toHaveTitle('Is a Wi-Fi QR code safe? How to share it well | QRevermore');
  await page.getByRole('link', { name: 'Make a Wi-Fi QR code' }).click();
  await expect(page).toHaveURL(/\/wifi$/);

  const html = await (await request.get('/de/guides/print-size')).text();
  expect(await jsonLdTypes(html)).toEqual(['Article', 'BreadcrumbList', 'Organization']);
  expect(html).toMatch(/hrefLang="pt" href="[^"]*\/pt\/guides\/print-size"/);
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap).toContain('<loc>http://localhost:3000/ar/guides/static-vs-dynamic</loc>');
  expect((await request.get('/guides/nope')).status()).toBe(404);
});

test('the home page links to the other tools, and the new guides answer first', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'bulk QR code generator' }).click();
  await expect(page).toHaveURL(/\/batch$/);
  await page.goto('/fr/guides/qr-code-not-working');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Pourquoi mon QR code ne fonctionne plus ?',
  );
  await page.goto('/guides');
  await expect(page.getByRole('link', { name: 'How do I add a logo to a QR code?' })).toBeVisible();
});
