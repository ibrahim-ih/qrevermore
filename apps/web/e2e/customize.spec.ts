import { readFile } from 'node:fs/promises';

import AxeBuilder from '@axe-core/playwright';
import { type Download, type Page, expect, test } from '@playwright/test';
import { Resvg } from '@resvg/resvg-js';
import jsQR from 'jsqr';

/** Reads a downloaded PNG like a phone camera would: draws it in the page, decodes the pixels. */
async function scan(page: Page, download: Download): Promise<string | undefined> {
  const base64 = (await readFile(await download.path())).toString('base64');
  const size = 600;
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

const LOGO_PNG = new Resvg(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><rect width="10" height="10" fill="#e11d48"/><circle cx="5" cy="5" r="3" fill="#facc15"/></svg>',
  { fitTo: { mode: 'width', value: 200 } },
)
  .render()
  .asPng();

async function openCustomize(page: Page) {
  await page.getByText('Customize', { exact: true }).click();
  await expect(page.getByTestId('customize-panel')).toBeVisible();
}

async function downloadPng(page: Page) {
  const pending = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download PNG' }).filter({ visible: true }).click();
  return pending;
}

test('a preset and a logo still give a code that scans, at the chosen size', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('textbox', { name: 'Website or link' }).fill('qrevermore.com/menu');
  await openCustomize(page);

  await page.getByRole('radio', { name: 'Ocean' }).check();
  await page.getByTestId('logo-file').setInputFiles({
    name: 'cafe.png',
    mimeType: 'image/png',
    buffer: LOGO_PNG,
  });
  await expect(page.getByText('Logo: cafe.png')).toBeVisible();
  await page.getByRole('combobox', { name: 'PNG size' }).selectOption('2048');
  await expect(page.getByRole('combobox', { name: 'Error correction' })).toContainText(
    'Automatic (H)',
  );

  const download = await downloadPng(page);
  const size = await page.evaluate(
    async (base64) => {
      const image = new Image();
      image.src = `data:image/png;base64,${base64}`;
      await image.decode();
      return image.naturalWidth;
    },
    (await readFile(await download.path())).toString('base64'),
  );
  expect(size).toBe(2048);
  expect(await scan(page, download)).toBe('https://qrevermore.com/menu');
});

test('an SVG logo with a script is only ever drawn as pixels', async ({ page }) => {
  const dialogs: string[] = [];
  page.on('dialog', (dialog) => {
    dialogs.push(dialog.message());
    void dialog.dismiss();
  });
  await page.goto('/');
  await page.getByRole('textbox', { name: 'Website or link' }).fill('example.com');
  await openCustomize(page);
  await page.getByTestId('logo-file').setInputFiles({
    name: 'evil.svg',
    mimeType: 'image/svg+xml',
    buffer: Buffer.from(
      '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" onload="alert(1)"><script>alert(2)</script><rect width="40" height="40" fill="#059669"/></svg>',
    ),
  });
  await expect(page.getByText('Logo: evil.svg')).toBeVisible();
  const preview = async () =>
    decodeURIComponent((await page.getByTestId('qr-preview').getAttribute('src')) ?? '');
  await expect.poll(preview).toContain('<image href="data:image/png;base64,');
  expect(await preview()).not.toContain('script');
  expect(dialogs).toEqual([]);
});

test('a file that is not an image is refused with a message', async ({ page }) => {
  await page.goto('/');
  await openCustomize(page);
  await page.getByTestId('logo-file').setInputFiles({
    name: 'notes.txt',
    mimeType: 'text/plain',
    buffer: Buffer.from('hello'),
  });
  await expect(page.getByRole('alert').filter({ hasText: /\S/ })).toHaveText(
    'This file isn’t an image we can use. Try PNG, JPEG, WebP, GIF or SVG.',
  );
});

test('colors warn when the contrast is too low, and shapes leave the preset', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('textbox', { name: 'Website or link' }).fill('example.com');
  await openCustomize(page);
  await expect(page.getByTestId('contrast')).toContainText('scans well');

  await page.getByRole('textbox', { name: 'Hex code for Dots' }).fill('#cccccc');
  await expect(page.getByTestId('contrast')).toContainText('too low');
  await expect(page.getByRole('radio', { name: 'Soft' })).not.toBeChecked();

  await page.getByRole('radio', { name: 'Classic' }).check();
  await page.getByRole('radio', { name: 'Classy' }).check();
  await expect(page.getByText('Custom', { exact: true })).toBeVisible();
});

test('a built-in icon becomes the logo', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('textbox', { name: 'Website or link' }).fill('example.com/wifi');
  await openCustomize(page);
  await page.getByRole('button', { name: 'Wi-Fi', exact: true }).click();
  await expect(page.getByText('Logo: Wi-Fi')).toBeVisible();
  expect(await scan(page, await downloadPng(page))).toBe('https://example.com/wifi');
  await page.getByRole('button', { name: 'Remove the logo' }).click();
  await expect(page.getByText('Logo: Wi-Fi')).toBeHidden();
});

test('the open panel has no accessibility violations (RTL)', async ({ page }) => {
  await page.goto('/ar');
  await page.getByText('تخصيص', { exact: true }).click();
  await expect(page.getByTestId('customize-panel')).toBeVisible();
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(
    results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`),
  ).toEqual([]);
});

test('a gradient and two-part corners give a code that scans', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('textbox', { name: 'Website or link' }).fill('qrevermore.com/menu');
  await openCustomize(page);
  await page.getByRole('checkbox', { name: 'Gradient on the dots' }).check();
  await page.getByRole('radio', { name: 'Radial' }).check();
  await page.getByRole('textbox', { name: 'Hex code for Corner centers' }).fill('#b91c1c');
  await page
    .getByRole('group', { name: 'Corner centers' })
    .getByRole('radio', { name: 'Circle' })
    .check();
  await expect(page.getByText('Custom', { exact: true })).toBeVisible();
  const svg = async () =>
    decodeURIComponent((await page.getByTestId('qr-preview').getAttribute('src')) ?? '');
  await expect.poll(svg).toContain('<radialGradient');
  expect(await svg()).toContain('fill="#b91c1c"');
  expect(await scan(page, await downloadPng(page))).toBe('https://qrevermore.com/menu');
});

test('PDF and EPS downloads keep the design, with any frame text', async ({ page }) => {
  await page.goto('/ar');
  await page.getByRole('textbox').first().fill('qrevermore.com/menu');
  await page.getByText('تخصيص', { exact: true }).click();
  await expect(page.getByTestId('customize-panel')).toBeVisible();
  await page.getByRole('checkbox', { name: 'إضافة إطار مع دعوة لاتخاذ إجراء' }).check();

  for (const format of ['pdf', 'eps'] as const) {
    const pending = page.waitForEvent('download');
    await page.getByRole('button', { name: new RegExp(format.toUpperCase()) }).click();
    const download = await pending;
    expect(download.suggestedFilename()).toMatch(new RegExp(`^qrevermore-url-.+\\.${format}$`));
    const file = await readFile((await download.path()) as string, 'latin1');
    if (format === 'pdf') {
      expect(file.startsWith('%PDF-1.4')).toBe(true);
      expect(file).toContain('/ImageMask true');
    } else {
      expect(file.startsWith('%!PS-Adobe-3.0 EPSF-3.0')).toBe(true);
      expect(file).toContain('imagemask');
    }
  }
});

test('a template, a caption and a saved style', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('textbox', { name: 'Website or link' }).fill('qrevermore.com/menu');
  await openCustomize(page);
  await page.getByRole('button', { name: 'Restaurant' }).click();
  await expect(page.getByRole('textbox', { name: 'Frame text' })).toHaveValue('Scan for the menu');
  await page.getByRole('checkbox', { name: 'Show a line of text under the code' }).check();
  const svg = async () =>
    decodeURIComponent((await page.getByTestId('qr-preview').getAttribute('src')) ?? '');
  await expect.poll(svg).toContain('>qrevermore.com/menu</text>');
  expect(await svg()).toContain('fill="#7c2d12"');

  // The PNG is taller than wide: read it at its own proportions.
  const download = await downloadPng(page);
  const base64 = (await readFile(await download.path())).toString('base64');
  const { pixels, width, height } = await page.evaluate(async (base64) => {
    const image = new Image();
    image.src = `data:image/png;base64,${base64}`;
    await image.decode();
    const width = 600;
    const height = Math.round((600 * image.naturalHeight) / image.naturalWidth);
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d') as CanvasRenderingContext2D;
    context.drawImage(image, 0, 0, width, height);
    return { pixels: Array.from(context.getImageData(0, 0, width, height).data), width, height };
  }, base64);
  expect(height).toBeGreaterThan(width);
  expect(jsQR(new Uint8ClampedArray(pixels), width, height)?.data).toBe(
    'https://qrevermore.com/menu',
  );

  await page.getByRole('button', { name: 'Save this style' }).click();
  await page.getByRole('radio', { name: 'Classic' }).check();
  await expect.poll(svg).not.toContain('fill="#7c2d12"');
  await page.getByRole('button', { name: 'Style 1', exact: true }).click();
  await expect.poll(svg).toContain('fill="#7c2d12"');
  await page.reload();
  await openCustomize(page);
  await page.getByRole('button', { name: 'Remove Style 1' }).click();
  await expect(page.getByRole('button', { name: 'Style 1', exact: true })).toHaveCount(0);
});
