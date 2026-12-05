import AxeBuilder from '@axe-core/playwright';
import { type Page, expect, test } from '@playwright/test';

async function openCustomize(page: Page) {
  await page.getByText('Customize', { exact: true }).click();
  await expect(page.getByTestId('customize-panel')).toBeVisible();
}

test('a code that scans says so', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('textbox', { name: 'Website or link' }).fill('qrevermore.com/menu');
  await expect(page.getByTestId('scan-badge')).toHaveText('Checked: it scans.');
});

test('dots that are too light get a warning, and the one-click fix makes it scan', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByRole('textbox', { name: 'Website or link' }).fill('qrevermore.com/menu');
  await openCustomize(page);
  await page.getByRole('textbox', { name: 'Hex code for Dots' }).fill('#d4d4d8');
  await page.getByRole('textbox', { name: 'Hex code for Corner frames' }).fill('#e4e4e7');
  await page.getByRole('textbox', { name: 'Hex code for Corner centers' }).fill('#e4e4e7');

  const badge = page.getByTestId('scan-badge');
  await expect(badge.getByRole('status')).toBeVisible();
  await badge.getByRole('button', { name: 'Use darker colors' }).click();
  await expect(badge).toHaveText('Checked: it scans.');
  await expect(page.getByTestId('contrast')).toContainText('scans well');
});

test('light dots on a dark background can be swapped back', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('textbox', { name: 'Website or link' }).fill('example.com');
  await openCustomize(page);
  await page.getByRole('textbox', { name: 'Hex code for Background' }).fill('#111827');
  await page.getByRole('textbox', { name: 'Hex code for Dots' }).fill('#ffffff');
  await page.getByRole('textbox', { name: 'Hex code for Corner frames' }).fill('#ffffff');
  await page.getByRole('textbox', { name: 'Hex code for Corner centers' }).fill('#ffffff');

  const badge = page.getByTestId('scan-badge');
  await expect(badge).toContainText('Light dots on a dark background');
  await badge.getByRole('button', { name: 'Swap the colors' }).click();
  await expect(badge).toHaveText('Checked: it scans.');
  await expect(page.getByRole('textbox', { name: 'Hex code for Background' })).toHaveValue(
    '#ffffff',
  );
});

test('the warning and its fix are accessible (RTL)', async ({ page }) => {
  await page.goto('/ar');
  await page.getByRole('textbox', { name: 'موقع ويب أو رابط' }).fill('example.com');
  await page.getByText('تخصيص', { exact: true }).click();
  await page.getByRole('textbox', { name: 'الرمز السداسي: النقاط' }).fill('#d4d4d8');
  await expect(page.getByTestId('scan-badge').getByRole('button')).toBeVisible();
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(
    results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`),
  ).toEqual([]);
});
