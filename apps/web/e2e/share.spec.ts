import { expect, test } from '@playwright/test';

test.describe('with clipboard access', () => {
  test.skip(
    ({ browserName }) => browserName !== 'chromium',
    'Clipboard permissions are Chromium-only',
  );
  test.use({ permissions: ['clipboard-read', 'clipboard-write'] });

  test('a design link reopens the design, without the Wi-Fi password', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('radio', { name: 'Wi-Fi' }).check();
    await page.getByRole('textbox', { name: 'Network name' }).fill('Home');
    await page.getByLabel('Password', { exact: true }).fill('secret123');
    await page.getByText('Customize', { exact: true }).click();
    await page.getByRole('radio', { name: 'Ocean' }).check();
    await expect(page.getByTestId('scan-badge')).toHaveText('Checked: it scans.');

    await page
      .getByRole('button', { name: 'Copy link to this design' })
      .filter({ visible: true })
      .click();
    await expect(page.getByText('Link copied').filter({ visible: true })).toBeVisible();
    const link = await page.evaluate(() => navigator.clipboard.readText());
    expect(link).toMatch(/\/#d=[\w-]+$/);
    expect(link).not.toContain('secret');

    const other = await page.context().newPage();
    await other.goto(link);
    await expect(other.getByRole('textbox', { name: 'Network name' })).toHaveValue('Home');
    await expect(other.getByLabel('Password', { exact: true })).toHaveValue('');
    await expect(other).toHaveURL(/\/$/);
    await other.getByLabel('Password', { exact: true }).fill('secret123');
    await expect(other.getByTestId('scan-badge')).toHaveText('Checked: it scans.');
    // The restored Wi-Fi form loads late and moves the layout; on a busy machine the click can
    // land while the panel header is still moving, so open it until it is really open.
    const customize = other.locator('details').filter({
      has: other.getByText('Customize', { exact: true }),
    });
    await expect(async () => {
      if (!(await customize.evaluate((d) => (d as HTMLDetailsElement).open))) {
        await other.getByText('Customize', { exact: true }).click();
      }
      await expect(other.getByRole('radio', { name: 'Ocean' })).toBeChecked({ timeout: 2000 });
    }).toPass();
  });

  test('the image is copied to the clipboard as a PNG', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('textbox', { name: 'Website or link' }).fill('example.com');
    await page.getByRole('button', { name: 'Copy image' }).filter({ visible: true }).click();
    await expect(page.getByText('Image copied').filter({ visible: true })).toBeVisible();
    const types = await page.evaluate(async () => (await navigator.clipboard.read())[0]?.types);
    expect(types).toContain('image/png');
  });
});

test('share opens the share sheet with the PNG file', async ({ page }) => {
  await page.addInitScript(() => {
    const shared: unknown[] = [];
    Object.assign(window, { shared });
    Object.defineProperty(navigator, 'canShare', { value: () => true });
    Object.defineProperty(navigator, 'share', {
      value: async (data: { files: File[]; title: string }) => {
        shared.push({ name: data.files[0]?.name, type: data.files[0]?.type, title: data.title });
      },
    });
  });
  await page.goto('/');
  await page.getByRole('textbox', { name: 'Website or link' }).fill('example.com');
  await page.getByRole('button', { name: 'Share' }).filter({ visible: true }).click();
  await expect(page.getByText('Shared').filter({ visible: true })).toBeVisible();
  expect(await page.evaluate(() => (window as unknown as { shared: unknown[] }).shared)).toEqual([
    {
      name: 'qrevermore-url-example-com.png',
      type: 'image/png',
      title: 'QR code for https://example.com',
    },
  ]);
});

test('downloaded codes appear in the recent codes, reopen and can be cleared', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('recent-codes')).toBeHidden();

  for (const url of ['first.example', 'second.example']) {
    await page.getByRole('textbox', { name: 'Website or link' }).fill(url);
    await expect(page.getByTestId('scan-badge')).toHaveText('Checked: it scans.');
    const download = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download PNG' }).filter({ visible: true }).click();
    await download;
  }
  const recent = page.getByTestId('recent-codes');
  await expect(recent.getByRole('listitem')).toHaveCount(2);

  // Still there after a reload: kept in the browser.
  await page.reload();
  await expect(recent.getByRole('listitem')).toHaveCount(2);
  await recent
    .getByRole('button', { name: 'Open again: QR code for https://first.example' })
    .click();
  await expect(page.getByRole('textbox', { name: 'Website or link' })).toHaveValue('first.example');

  await recent.getByRole('button', { name: 'Clear history' }).click();
  await expect(recent).toBeHidden();
  await page.reload();
  await page.getByRole('textbox', { name: 'Website or link' }).waitFor();
  await expect(page.getByTestId('recent-codes')).toBeHidden();
});
