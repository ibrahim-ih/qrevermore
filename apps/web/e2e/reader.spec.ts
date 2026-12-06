import { readFile } from 'node:fs/promises';

import { type Page, expect, test } from '@playwright/test';

/** Makes a code with the generator and returns its PNG, as a photo of it would be. */
async function codePng(page: Page, url: string): Promise<Buffer> {
  await page.goto('/');
  await page.getByRole('textbox', { name: 'Website or link' }).fill(url);
  await expect(page.getByTestId('qr-preview')).toBeVisible();
  const pending = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download PNG' }).click();
  return readFile(await (await pending).path());
}

async function read(page: Page, path: string, png: Buffer) {
  await page.goto(path);
  await page
    .getByTestId('reader-file')
    .setInputFiles({ name: 'code.png', mimeType: 'image/png', buffer: png });
  return page.getByTestId('reader-result');
}

test('a code from a dynamic QR service is flagged, and can be replaced', async ({ page }) => {
  const csp: string[] = [];
  page.on('console', (m) => {
    if (/Content Security Policy/i.test(m.text())) csp.push(m.text());
  });
  const png = await codePng(page, 'qrco.de/bfMenu42');
  const result = await read(page, '/qr-code-reader', png);
  await expect(result).toHaveAttribute('data-durability', 'dynamic');
  await expect(page.getByTestId('reader-text')).toHaveText('https://qrco.de/bfMenu42');
  await expect(page.getByTestId('reader-verdict')).toHaveText('This code may stop working');
  await expect(result).toContainText('QR Code Generator (qrco.de)');

  await page.getByRole('textbox', { name: 'Final address' }).fill('example.com/menu');
  await page.getByRole('button', { name: 'Make a static code' }).click();
  await expect(page.getByRole('textbox', { name: 'Website or link' })).toHaveValue(
    'example.com/menu',
  );
  expect(csp).toEqual([]);
});

test('a plain link is safe, and a copy opens in the generator', async ({ page }) => {
  const png = await codePng(page, 'example.com/menu');
  const result = await read(page, '/fr/qr-code-reader', png);
  await expect(result).toHaveAttribute('data-durability', 'link');
  await expect(page.getByTestId('reader-verdict')).toHaveText('Ce code n’expirera pas');
  await page.getByRole('link', { name: 'Créer une copie statique de ce code' }).click();
  await expect(page).toHaveURL(/\/fr$/);
  await expect(page.getByRole('textbox', { name: 'Site web ou lien' })).toHaveValue(
    'https://example.com/menu',
  );
});

test('a link that imitates a brand is flagged as phishing', async ({ page }) => {
  const png = await codePng(page, 'https://paypal.secure-login.top/verify');
  await read(page, '/qr-code-reader', png);
  const safety = page.getByTestId('reader-safety');
  await expect(safety).toHaveAttribute('data-level', 'danger');
  await expect(safety).toContainText('paypal');
  await expect(page.getByRole('link', { name: 'Make a static copy of this code' })).toHaveCount(0);
});

test('an image without a code says so', async ({ page }) => {
  await page.goto('/ar/qr-code-reader');
  const blank = await page.evaluate(async () => {
    const canvas = document.createElement('canvas');
    canvas.width = 200;
    canvas.height = 200;
    const context = canvas.getContext('2d') as CanvasRenderingContext2D;
    context.fillStyle = '#fff';
    context.fillRect(0, 0, 200, 200);
    return canvas.toDataURL('image/png').split(',')[1] ?? '';
  });
  await page.getByTestId('reader-file').setInputFiles({
    name: 'blank.png',
    mimeType: 'image/png',
    buffer: Buffer.from(blank, 'base64'),
  });
  await expect(page.getByRole('alert').filter({ hasText: 'QR' })).toHaveText(
    'لم يُعثر على رمز QR في هذه الصورة. جرّب صورة أوضح وأقرب إلى الرمز.',
  );
});
