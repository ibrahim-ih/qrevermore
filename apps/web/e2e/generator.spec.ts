import { readFile } from 'node:fs/promises';

import { type Download, type Page, expect, test } from '@playwright/test';
import jsQR from 'jsqr';

/** Reads a downloaded PNG like a phone camera would: draws it in the page, decodes the pixels. */
async function scan(page: Page, download: Download): Promise<string | undefined> {
  const base64 = (await readFile(await download.path())).toString('base64');
  const size = 400;
  const pixels = await page.evaluate(
    async ({ base64, size }) => {
      const image = new Image();
      image.src = `data:image/png;base64,${base64}`;
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const context = canvas.getContext('2d') as CanvasRenderingContext2D;
      context.fillStyle = '#fff';
      context.fillRect(0, 0, size, size);
      context.drawImage(image, 0, 0, size, size);
      return Array.from(context.getImageData(0, 0, size, size).data);
    },
    { base64, size },
  );
  return jsQR(new Uint8ClampedArray(pixels), size, size)?.data;
}

async function downloadPng(page: Page) {
  const pending = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download PNG' }).click();
  return pending;
}

test('a link code previews, then downloads as a PNG that scans', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('qr-status')).toHaveText('Your QR code appears here as you type.');
  await expect(page.getByRole('button', { name: 'Download PNG' })).toBeDisabled();

  await page.getByRole('textbox', { name: 'Website or link' }).fill('qrevermore.com/menu');
  await expect(
    page.getByRole('img', { name: 'QR code for https://qrevermore.com/menu' }),
  ).toBeVisible();

  const download = await downloadPng(page);
  // The button confirms for 2 s: check it before the (slower) decoding below.
  await expect(page.getByRole('button', { name: 'Downloaded' })).toBeVisible();
  expect(download.suggestedFilename()).toBe('qrevermore-url-qrevermore-com.png');
  expect(await scan(page, download)).toBe('https://qrevermore.com/menu');
});

test('the SVG download is a standalone, labelled image', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('textbox', { name: 'Website or link' }).fill('example.com');
  await expect(page.getByTestId('qr-preview')).toBeVisible();
  const pending = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download SVG' }).click();
  const download = await pending;
  expect(download.suggestedFilename()).toBe('qrevermore-url-example-com.svg');
  const svg = await readFile(await download.path(), 'utf8');
  expect(svg).toMatch(/^<svg xmlns="http:\/\/www.w3.org\/2000\/svg"/);
  expect(svg).toContain('width="1024" height="1024"');
  expect(svg).toContain('aria-label="QR code for https://example.com"');
});

test('a Wi-Fi code escapes the network name and password, and scans', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('radio', { name: 'Wi-Fi' }).check();
  await page.getByRole('textbox', { name: 'Network name' }).fill('Home;5G');
  await page.getByLabel('Password', { exact: true }).fill('p@ss:word');
  await page.getByRole('checkbox', { name: 'Hidden network' }).check();
  await expect(
    page.getByRole('img', { name: 'QR code for the Wi-Fi network Home;5G' }),
  ).toBeVisible();

  const download = await downloadPng(page);
  expect(download.suggestedFilename()).toBe('qrevermore-wifi-home-5g.png');
  expect(await scan(page, download)).toBe(String.raw`WIFI:T:WPA;S:Home\;5G;P:p@ss\:word;H:true;;`);
});

test('a Wi-Fi network needs its password, unless it is open', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('radio', { name: 'Wi-Fi' }).check();
  await page.getByRole('textbox', { name: 'Network name' }).fill('Guests');
  const status = page.getByTestId('qr-status');
  await expect(status).toHaveText('Enter the password, or choose an open network.');
  await expect(page.getByRole('button', { name: 'Download PNG' })).toBeDisabled();

  const password = page.getByLabel('Password', { exact: true });
  await password.focus();
  await password.blur();
  await expect(password).toHaveAttribute('aria-invalid', 'true');

  await page.getByRole('button', { name: 'Show password' }).click();
  await expect(password).toHaveAttribute('type', 'text');

  await page.getByRole('combobox', { name: 'Security' }).selectOption('nopass');
  await expect(password).toBeHidden();
  await expect(
    page.getByRole('img', { name: 'QR code for the Wi-Fi network Guests' }),
  ).toBeVisible();
});

test('a contact card scans as a vCard', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('radio', { name: 'Contact' }).check();
  await page.getByRole('textbox', { name: 'First name' }).fill('Sara');
  await page.getByRole('textbox', { name: 'Last name' }).fill('Martín');
  await page.getByRole('textbox', { name: 'Mobile phone' }).fill('+33 6 12 34 56 78');
  await page.getByRole('textbox', { name: 'Email' }).fill('sara@example.com');
  await expect(
    page.getByRole('img', { name: 'QR code for the contact card of Sara Martín' }),
  ).toBeVisible();

  const download = await downloadPng(page);
  expect(download.suggestedFilename()).toBe('qrevermore-vcard-sara-martin.png');
  const vcard = await scan(page, download);
  expect(vcard?.split('\r\n')).toEqual([
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Martín;Sara;;;',
    'FN:Sara Martín',
    'TEL;TYPE=CELL:+33612345678',
    'EMAIL;TYPE=INTERNET:sara@example.com',
    'END:VCARD',
  ]);
});

test('Arabic text scans back in Arabic, on the Arabic page', async ({ page }) => {
  await page.goto('/ar');
  await page.getByRole('radio', { name: 'نص', exact: true }).check();
  await page.getByRole('textbox', { name: 'نصّك' }).fill('مرحبا بكم');
  await expect(page.getByTestId('qr-preview')).toBeVisible();
  const pending = page.waitForEvent('download');
  await page.getByRole('button', { name: 'تنزيل PNG' }).click();
  expect(await scan(page, await pending)).toBe('مرحبا بكم');
});

test('each form keeps its values when switching types', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('textbox', { name: 'Website or link' }).fill('example.com');
  await page.getByRole('radio', { name: 'Text' }).check();
  await page.getByRole('textbox', { name: 'Your text' }).fill('hello');
  await page.getByRole('radio', { name: 'Link' }).check();
  await expect(page.getByRole('textbox', { name: 'Website or link' })).toHaveValue('example.com');
  await expect(page.getByRole('img', { name: 'QR code for https://example.com' })).toBeVisible();
});

test('tracking parameters can be removed, and the robustness test runs', async ({ page }) => {
  await page.goto('/');
  const link = page.getByRole('textbox', { name: 'Website or link' });
  await link.fill('example.com/menu?utm_source=flyer&utm_medium=print&id=4');
  const health = page.locator('[data-testid="code-health"]:visible');
  await health.getByRole('button', { name: 'Remove tracking parameters' }).click();
  await expect(link).toHaveValue('example.com/menu?id=4');
  // The test runs on the code shown: wait for the preview to catch up with the shorter link.
  await expect(
    page.getByRole('img', { name: 'QR code for https://example.com/menu?id=4' }).first(),
  ).toBeAttached();
  await health.getByRole('button', { name: 'Test robustness' }).click();
  await expect(health.getByTestId('robustness')).toHaveAttribute('data-score', /[34]/, {
    // Four renders read back on the device: slow CI machines need more than the default.
    timeout: 30_000,
  });
});
