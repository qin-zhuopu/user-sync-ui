import { test, expect } from '@playwright/test';

test('homepage has title', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Vite \+ React/);
});

test('counter increments', async ({ page }) => {
  await page.goto('/');

  const button = page.getByRole('button', { name: /count is/i });
  await expect(button).toHaveText(/count is 0/);

  await button.click();
  await expect(button).toHaveText(/count is 1/);
});
