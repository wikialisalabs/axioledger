import { expect, test } from '@playwright/test';

test('embeds a registered app inside the Shell route', async ({ page }) => {
  await page.goto('/os/axiopass-wallet');

  await expect(page.getByRole('heading', { name: 'Axiopass Wallet' })).toBeVisible();
  await expect(page.locator('iframe[title="Axiopass Wallet application"]'))
    .toHaveAttribute('src', 'http://localhost:3000');
});

test('returns 404 for an app id outside the registry', async ({ page }) => {
  const response = await page.goto('/os/not-registered');

  expect(response?.status()).toBe(404);
});
