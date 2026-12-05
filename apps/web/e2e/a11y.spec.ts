import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const pages = [
  '/',
  '/fr',
  '/ar',
  '/wifi',
  '/ar/vcard',
  '/es/event',
  '/contact',
  '/qr-code-reader',
  '/ar/qr-code-reader',
  '/guides',
  '/guides/wifi-security',
  '/ar/guides/colors',
  '/de/nope',
  '/privacy',
  '/ar/terms',
  '/fr/legal',
];

for (const path of pages) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test(`${path} has no accessibility violations (${colorScheme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme });
      await page.goto(path);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(
        results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`),
      ).toEqual([]);
    });
  }
}

test('keyboard users can skip to the content and open the language menu', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  const summary = page.getByRole('banner').getByLabel(/Language: English/);
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('banner').getByRole('link', { name: 'Français' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('banner').getByRole('link', { name: 'Français' })).toBeHidden();
  await expect(summary).toBeFocused();
});

test('the generator with an error, then a code, has no accessibility violations (RTL)', async ({
  page,
}) => {
  const audit = async () => {
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(
      results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`),
    ).toEqual([]);
  };
  await page.goto('/ar');
  await page.getByRole('radio', { name: 'Wi-Fi' }).check();
  await page.getByRole('textbox', { name: 'اسم الشبكة' }).fill('بيت');
  const password = page.getByLabel('كلمة المرور', { exact: true });
  await password.focus();
  await password.blur();
  await expect(page.getByText('أدخل كلمة المرور، أو اختر شبكة مفتوحة.')).toHaveCount(2);
  await audit();
  await password.fill('كلمة سر');
  await expect(page.getByTestId('qr-preview')).toBeVisible();
  await audit();
});
