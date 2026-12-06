import { execFileSync } from 'node:child_process';

import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('a CSV becomes a ZIP of codes, with bad rows reported', async ({ page }) => {
  await page.goto('/batch');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Bulk QR code generator');
  const list = page.getByRole('textbox', { name: 'Links or CSV, one code per row' });
  await list.fill(
    'name;url\nTable 1;qrevermore.com/t1\nTable 2;https://qrevermore.com/t2\nEmpty;\n',
  );
  await expect(page.getByTestId('batch-summary')).toContainText('2 codes ready.');
  await expect(page.getByRole('list', { name: 'First codes' }).getByRole('listitem')).toHaveCount(
    2,
  );

  await page.getByRole('radio', { name: 'SVG' }).check();
  const pending = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download ZIP (2 codes)' }).click();
  const download = await pending;
  expect(download.suggestedFilename()).toBe('qrevermore-batch-2.zip');
  const listing = execFileSync('python3', [
    '-c',
    'import sys,zipfile;z=zipfile.ZipFile(sys.argv[1]);assert z.testzip() is None;print(",".join(z.namelist()));print(z.read("table-1.svg").decode()[:4])',
    await download.path(),
  ])
    .toString()
    .trim()
    .split('\n');
  expect(listing).toEqual(['table-1.svg,table-2.svg', '<svg']);

  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test('the example and PNG export work in Arabic', async ({ page }) => {
  await page.goto('/ar/batch');
  await page.getByRole('button', { name: 'تحميل مثال' }).click();
  const pending = page.waitForEvent('download');
  await page.getByRole('button', { name: /تنزيل ZIP/ }).click();
  const download = await pending;
  const names = execFileSync('python3', [
    '-c',
    'import sys,zipfile;z=zipfile.ZipFile(sys.argv[1]);print(",".join(z.namelist()));print(z.read(z.namelist()[0])[:8].hex())',
    await download.path(),
  ])
    .toString()
    .trim()
    .split('\n');
  expect(names).toEqual(['table-1.png,table-2.png,table-3.png', '89504e470d0a1a0a']);
});
