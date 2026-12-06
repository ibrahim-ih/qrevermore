import { expect, test } from '@playwright/test';

test.use({ serviceWorkers: 'allow' });

test('after one visit, the tools open and work offline', async ({ page, context }) => {
  await page.goto('/fr');
  await page.evaluate(async () => {
    const registration = await navigator.serviceWorker.ready;
    // Wait until the tool pages of the language are kept.
    for (let i = 0; i < 50; i++) {
      const cache = (await caches.keys()).find((key) => key.startsWith('qrevermore-pages-'));
      const kept = cache ? await (await caches.open(cache)).keys() : [];
      if (kept.length >= 3 && registration.active) return;
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    throw new Error('The tool pages were not kept.');
  });

  await context.setOffline(true);
  await page.goto('/fr/batch');
  await expect(page.getByTestId('offline-banner')).toBeVisible();
  await page.goto('/fr');
  await page.getByRole('textbox', { name: 'Site web ou lien' }).fill('example.com/hors-ligne');
  await expect(page.getByTestId('qr-preview')).toBeVisible();
  // A page never visited falls back to the home page of the language.
  await page.goto('/fr/privacy');
  await expect(page.getByRole('textbox', { name: 'Site web ou lien' })).toBeVisible();
  await context.setOffline(false);
});
