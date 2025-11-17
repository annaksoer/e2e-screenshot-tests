const { test, expect } = require('@playwright/test');

test.describe('Магазин (Shop Page)', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/shop.html');
    });

    // Тест 1: Перевірка наявності товарів
    test('Має відображатися список товарів', async ({ page }) => {
        const products = page.locator('.product');
        await expect(products).toHaveCount(2);
    });

    // Тест 2: Перевірка ціни
    test('Ціна Pixel 8 має бути коректною', async ({ page }) => {
        const pixelPrice = page.locator('.product').filter({ hasText: 'Pixel 8' }).locator('.price');
        await expect(pixelPrice).toHaveText('$699');
    });

    // Тест 3: Функціонал додавання в кошик
    test('Кнопка Купити показує повідомлення', async ({ page }) => {
        await page.locator('.product').filter({ hasText: 'iPhone 15' }).getByRole('button', { name: 'Купити' }).click();
        await expect(page.locator('#cart-message')).toHaveText('iPhone 15 додано у кошик!');
    });

    // Тест 4 (Мобільний): Перевірка видимості на вузькому екрані
    test('Заголовок має бути видимим', async ({ page }) => {
        await expect(page.locator('h1')).toBeVisible();
    });
});
