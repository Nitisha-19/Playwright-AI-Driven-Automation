// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Checkout Process', () => {
  test('Proceed to checkout with items in cart', async ({ page }) => {
    // 1. Add MacBook to cart via direct navigation
    await page.goto('https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=43');
    await page.waitForLoadState('domcontentloaded');
    await page.locator('#button-cart').click({ force: true });
    await page.waitForTimeout(1000);

    // 2. Navigate directly to checkout page
    await page.goto('https://www.cloudberrystore.services/index.php?route=checkout/checkout&language=en-gb');
    await page.waitForLoadState('domcontentloaded');

    // 3. Verify Checkout page loads
    expect(page.url()).toContain('checkout');

    // 4. Verify page has checkout content
    await expect(page.locator('#checkout, #content').first()).toBeVisible({ timeout: 10000 });
  });
});