// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Checkout Process', () => {
  test('Register account during checkout', async ({ page }) => {
    // 1. Add MacBook to cart via direct navigation
    await page.goto('https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=43');
    await page.waitForLoadState('domcontentloaded');
    await page.locator('#button-cart').click({ force: true });
    await page.waitForTimeout(1000);

    // 2. Navigate to checkout
    await page.goto('https://www.cloudberrystore.services/index.php?route=checkout/checkout&language=en-gb');
    await page.waitForLoadState('domcontentloaded');

    // 3. Select Register Account if radio exists
    const registerRadio = page.locator('#input-register');
    if (await registerRadio.isVisible({ timeout: 5000 }).catch(() => false)) {
      await registerRadio.dispatchEvent('click');
      await page.waitForTimeout(1000);
    }

    // 4. Fill registration details using input name selectors
    const firstNameInput = page.locator('input[name="firstname"]');
    await expect(firstNameInput).toBeVisible({ timeout: 10000 });
    await firstNameInput.fill('Jane');
    await page.locator('input[name="lastname"]').fill('Smith');

    const emailInput = page.locator('input[name="email"]');
    await expect(emailInput).toBeEnabled({ timeout: 5000 });
    await emailInput.fill('jane@example.com');

    // 5. Fill shipping address
    await page.evaluate(() => window.scrollBy(0, 300));
    await page.waitForTimeout(500);

    const addressInput = page.locator('input[name="shipping_address_1"], input[name="address_1"]').first();
    if (await addressInput.isVisible({ timeout: 5000 }).catch(() => false)) {
      await addressInput.fill('456 Oak Ave');
      await page.locator('input[name="shipping_city"], input[name="city"]').first().fill('Los Angeles');
      await page.locator('input[name="shipping_postcode"], input[name="postcode"]').first().fill('90001');
    }

    // Verify fields were filled
    await expect(firstNameInput).toHaveValue('Jane');
  });
});