// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import { ShoppingCartPage } from '../pages/ShoppingCartPage';

test.describe('Shopping Cart Operations', () => {
  test('Add single product to cart', async ({ page }) => {
    const homePage = new HomePage(page);
    const productDetailsPage = new ProductDetailsPage(page);
    const shoppingCartPage = new ShoppingCartPage(page);

    // 1. Navigate to MacBook product page directly
    await page.goto('https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=43');
    await page.waitForLoadState('domcontentloaded');

    // 2. Verify quantity field shows default value of 1
    await expect(productDetailsPage.quantityInput).toHaveValue('1', { timeout: 10000 });

    // 3. Click 'Add to Cart' button
    await productDetailsPage.clickAddToCart();
    await page.waitForTimeout(2000);

    // 4. Navigate to shopping cart page
    await page.goto('https://www.cloudberrystore.services/index.php?route=checkout/cart&language=en-gb');
    await page.waitForLoadState('domcontentloaded');

    // expect: Added product (MacBook) appears in cart
    await expect(page.locator('#output-cart').getByText('MacBook')).toBeVisible({ timeout: 10000 });
  });
});
