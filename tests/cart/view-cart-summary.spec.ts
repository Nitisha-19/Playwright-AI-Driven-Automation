// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';

test.describe('Shopping Cart Operations', () => {
  test('View shopping cart summary', async ({ page }) => {
    const productDetailsPage = new ProductDetailsPage(page);

    // Add product to cart first
    await page.goto('https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=43');
    await page.waitForLoadState('domcontentloaded');
    await productDetailsPage.clickAddToCart();
    await page.waitForTimeout(2000);

    // 1. Navigate to shopping cart page
    await page.goto('https://www.cloudberrystore.services/index.php?route=checkout/cart&language=en-gb');
    await page.waitForLoadState('domcontentloaded');

    expect(page.url()).toContain('checkout/cart');
    expect(await page.title()).toContain('Shopping Cart');

    // Breadcrumb
    await expect(page.getByRole('heading', { name: /Shopping Cart/i })).toBeVisible({ timeout: 10000 });

    // 2. Product name is shown
    await expect(page.locator('#output-cart').getByText('MacBook')).toBeVisible({ timeout: 10000 });

    // Quantities are shown
    await expect(page.locator('input[name^="quantity"]').first()).toBeVisible({ timeout: 10000 });

    // 3. Totals
    await expect(page.locator('#output-cart').getByText(/Sub-Total/i)).toBeVisible({ timeout: 5000 });
    await expect(page.locator('#output-cart').getByText(/Total/i).last()).toBeVisible({ timeout: 5000 });
  });
});
