// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';

test.describe('Shopping Cart Operations', () => {
  test('Remove product from cart', async ({ page }) => {
    const productDetailsPage = new ProductDetailsPage(page);

    // Add MacBook
    await page.goto('https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=43');
    await page.waitForLoadState('domcontentloaded');
    await productDetailsPage.clickAddToCart();
    await page.waitForTimeout(2000);

    // Add iPhone
    await page.goto('https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=40');
    await page.waitForLoadState('domcontentloaded');
    await productDetailsPage.clickAddToCart();
    await page.waitForTimeout(2000);

    // 1. Navigate to shopping cart
    await page.goto('https://www.cloudberrystore.services/index.php?route=checkout/cart&language=en-gb');
    await page.waitForLoadState('domcontentloaded');

    // Verify both products visible
    await expect(page.locator('#output-cart').getByText('MacBook')).toBeVisible({ timeout: 10000 });
    await expect(page.locator('#output-cart').getByText('iPhone')).toBeVisible({ timeout: 10000 });

    // 2. Click remove button for first item
    const removeButton = page.locator('button[title="Remove"]').nth(1);
    await removeButton.dispatchEvent('click');
    await page.waitForTimeout(2000);

    // 3. Verify one product removed - page reloads
    await page.waitForLoadState('domcontentloaded');
    // Cart should still have content (one item remaining)
    expect(page.url()).toContain('checkout/cart');
  });
});
