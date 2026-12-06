import { readFile } from 'node:fs/promises';

import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('a Wi-Fi card is previewed and downloads as a PDF', async ({ page }) => {
  await page.goto('/wifi');
  await page.locator('[data-generator][data-interactive]').waitFor();
  await page.getByRole('textbox', { name: 'Network name' }).fill('Café Home');
  await page.getByRole('textbox', { name: 'Password' }).fill('secret123');
  await page.getByRole('button', { name: 'Print kit' }).filter({ visible: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Print kit' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('radio', { name: 'Wi-Fi card' })).toBeChecked();
  const preview = async () =>
    decodeURIComponent((await dialog.getByTestId('kit-preview').getAttribute('src')) ?? '');
  await expect.poll(preview).toContain('>Café Home</text>');
  expect(await preview()).toContain('>secret123</text>');
  await dialog.getByRole('checkbox', { name: 'Print the password' }).uncheck();
  await expect.poll(preview).not.toContain('>secret123</text>');
  await expect(dialog.getByTestId('print-guide')).toContainText('6.2 cm');

  expect((await new AxeBuilder({ page }).include('dialog[open]').analyze()).violations).toEqual([]);

  const pending = page.waitForEvent('download');
  await dialog.getByRole('button', { name: 'Download PDF' }).click();
  const download = await pending;
  expect(download.suggestedFilename()).toBe('qrevermore-wifi-card.pdf');
  const pdf = await readFile(await download.path());
  expect(pdf.subarray(0, 8).toString()).toBe('%PDF-1.4');
  expect(pdf.toString('latin1')).toMatch(/\/MediaBox \[0 0 297\.6\d* 419\.5\d*\]/);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
});

test('a link gets a table tent and an A4 sheet with size guidance', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('textbox', { name: 'Website or link' }).fill('qrevermore.com/menu');
  await page.getByRole('button', { name: 'Print kit' }).filter({ visible: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Print kit' });
  await expect(dialog.getByRole('radio', { name: 'Table tent' })).toBeChecked();
  await dialog.getByRole('textbox', { name: 'Big text' }).fill('Scan for the menu');
  const preview = async () =>
    decodeURIComponent((await dialog.getByTestId('kit-preview').getAttribute('src')) ?? '');
  await expect.poll(preview).toContain('>Scan for the menu</text>');
  await dialog.getByRole('radio', { name: 'A4 sheet' }).check();
  await dialog.getByRole('combobox', { name: 'Size of each code' }).selectOption('25');
  await expect(dialog.getByTestId('print-guide')).toContainText('2.5 cm');
  expect((await preview()).match(/<g transform="matrix/g)?.length).toBeGreaterThan(20);
});
