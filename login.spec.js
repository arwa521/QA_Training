const { test, expect } = require('@playwright/test');

test('My first Playwright test', async ({ page }) => {
  await page.goto('https://example.com');
  await page.screenshot({ path: 'page.png' });
  await expect(page).toHaveTitle('Example Domain');
});