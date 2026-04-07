// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';

test.describe('Shopping Cart Operations', () => {
  test('Modify quantity in cart', async ({ page }) => {
    const productDetailsPage = new ProductDetailsPage(page);

    // Add product to cart first
    await page.goto('https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=43');
    await page.waitForLoadState('domcontentloaded');
    await productDetailsPage.clickAddToCart();
    await page.waitForTimeout(2000);

    // 1. Navigate to shopping cart
    await page.goto('https://www.cloudberrystore.services/index.php?route=checkout/cart&language=en-gb');
    await page.waitForLoadState('domcontentloaded');

    // 2. Verify quantity field is editable
    const quantityInput = page.locator('input[name^="quantity"]').first();
    await expect(quantityInput).toBeVisible({ timeout: 10000 });

    // 3. Modify quantity from 1 to 2
    await quantityInput.fill('2');

    // Click update button
    const updateButton = page.locator('button[data-bs-toggle="tooltip"][type="submit"]').first();
    if (await updateButton.isVisible({ timeout: 3000 })) {
      await updateButton.click();
      await page.waitForTimeout(1000);
    }

    // Verify quantity updated
    await expect(quantityInput).toHaveValue('2', { timeout: 5000 });
  });
});
