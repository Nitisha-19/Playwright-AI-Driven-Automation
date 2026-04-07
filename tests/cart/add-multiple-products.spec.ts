// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';

test.describe('Shopping Cart Operations', () => {
  test('Add multiple products to cart', async ({ page }) => {
    const productDetailsPage = new ProductDetailsPage(page);

    // 1. Add MacBook (product_id=43) to cart
    await page.goto('https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=43');
    await page.waitForLoadState('domcontentloaded');
    await productDetailsPage.clickAddToCart();
    await page.waitForTimeout(2000);

    // 2. Add iPhone (product_id=40) to cart
    await page.goto('https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=40');
    await page.waitForLoadState('domcontentloaded');
    expect(await page.title()).toContain('iPhone');
    await productDetailsPage.clickAddToCart();
    await page.waitForTimeout(2000);

    // 3. Navigate to shopping cart
    await page.goto('https://www.cloudberrystore.services/index.php?route=checkout/cart&language=en-gb');
    await page.waitForLoadState('domcontentloaded');

    // expect: Shopping cart displays both products
    await expect(page.locator('#output-cart').getByText('MacBook')).toBeVisible({ timeout: 10000 });
    await expect(page.locator('#output-cart').getByText('iPhone')).toBeVisible({ timeout: 10000 });
  });
});
