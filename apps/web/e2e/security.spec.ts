import { type Page, expect, test } from '@playwright/test';

import { CLOUD } from './flags.ts';

/** Records every Content-Security-Policy violation of the page, workers included. */
async function watchCsp(page: Page) {
  const violations: string[] = [];
  page.on('console', (message) => {
    if (/Content Security Policy/i.test(message.text())) violations.push(message.text());
  });
  await page.addInitScript(() => {
    document.addEventListener('securitypolicyviolation', (event) => {
      console.error(
        `Content Security Policy violation: ${event.violatedDirective} ${event.blockedURI}`,
      );
    });
  });
  return violations;
}

test('pages are served with the security headers', async ({ request }) => {
  for (const url of ['/', '/fr/privacy', '/_next/static/not-found.js']) {
    const headers = (await request.get(url)).headers();
    const csp = headers['content-security-policy'] ?? '';
    expect(csp, url).toContain("script-src 'self' 'unsafe-inline';");
    expect(csp, url).toContain("worker-src 'none'");
    expect(csp, url).toContain("object-src 'none'");
    expect(csp, url).toContain("frame-ancestors 'none'");
    expect(csp, url).toContain('connect-src');
    // Server features off: the browser never talks to the API, so the CSP doesn't allow it.
    expect(csp.includes(':4000'), url).toBe(CLOUD);
    expect(headers['x-content-type-options'], url).toBe('nosniff');
    expect(headers['referrer-policy'], url).toBe('strict-origin-when-cross-origin');
    expect(headers['x-frame-options'], url).toBe('DENY');
    expect(headers['permissions-policy'], url).toContain('camera=(self)');
  }
});

test('making and downloading a code breaks no CSP rule', async ({ page }) => {
  const violations = await watchCsp(page);
  await page.goto('/');
  await page.getByRole('textbox', { name: 'Website or link' }).fill('qrevermore.com');
  await expect(page.getByTestId('qr-preview')).toBeVisible();
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download PNG' }).click();
  await download;
  expect(violations).toEqual([]);
});
