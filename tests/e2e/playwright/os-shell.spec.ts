import { expect, test, type APIRequestContext } from '@playwright/test';

async function expectShellOriginAllowed(request: APIRequestContext, appUrl: string): Promise<void> {
  const response = await request.get(appUrl);
  const headers = response.headers();
  const contentSecurityPolicy = headers['content-security-policy'] ?? '';

  expect(response.ok()).toBeTruthy();
  expect(headers['x-frame-options']).toBeUndefined();
  expect(contentSecurityPolicy).toContain("frame-ancestors 'self'");
  expect(contentSecurityPolicy).toContain('http://localhost:3021');
}

test('embeds a registered app inside the Shell route', async ({ page, request }) => {
  await expectShellOriginAllowed(request, 'http://localhost:3000');
  await page.goto('/os/axiopass-wallet');

  await expect(page.getByRole('heading', { name: 'Axiopass Wallet' })).toBeVisible();
  await expect(page.frameLocator('iframe[title="Axiopass Wallet application"]').locator('body')).toBeVisible();
});

test('embeds governance only for the configured Shell origin', async ({ page, request }) => {
  await expectShellOriginAllowed(request, 'http://localhost:3001');
  await page.goto('/os/axq-governance-ui');

  await expect(page.getByRole('heading', { name: 'AXQ Governance' })).toBeVisible();
  await expect(page.frameLocator('iframe[title="AXQ Governance application"]').locator('body')).toBeVisible();
});

test('returns 404 for an app id outside the registry', async ({ page }) => {
  const response = await page.goto('/os/not-registered');

  expect(response?.status()).toBe(404);
});
