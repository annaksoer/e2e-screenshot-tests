const { test, expect } = require('@playwright/test');

test('Перевірка змін сторінки за скриншотом', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveScreenshot('index-page.png', { fullPage: true });
});

test('Порівняння скриншота елемента H1', async ({ page }) => {
  await page.goto('/');
  const element = page.locator('h1');
  await expect(element).toHaveScreenshot('index-page-h1.png');
});
