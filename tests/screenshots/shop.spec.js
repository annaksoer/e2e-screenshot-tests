const { test, expect } = require('@playwright/test');

test('Shop: Візуальна перевірка списку товарів', async ({ page }) => {
    await page.goto('/shop.html');
    await expect(page.locator('#product-list')).toHaveScreenshot('shop-list.png');
});

test('Shop: Візуальна перевірка кнопки купити', async ({ page }) => {
    await page.goto('/shop.html');
    const btn = page.locator('button').first();
    await expect(btn).toHaveScreenshot('buy-button.png');
});
