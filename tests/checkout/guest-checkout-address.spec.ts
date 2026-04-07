// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Checkout Process', () => {
  test('Guest checkout - Enter shipping address', async ({ page }) => {
    // 1. Add MacBook to cart via direct navigation
    await page.goto('https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=43');
    await page.waitForLoadState('domcontentloaded');
    await page.locator('#button-cart').click({ force: true });
    await page.waitForTimeout(1000);

    // 2. Navigate to checkout
    await page.goto('https://www.cloudberrystore.services/index.php?route=checkout/checkout&language=en-gb');
    await page.waitForLoadState('domcontentloaded');

    // 3. Select Guest Checkout if radio exists
    const guestRadio = page.locator('#input-guest');
    if (await guestRadio.isVisible({ timeout: 5000 }).catch(() => false)) {
      await guestRadio.dispatchEvent('click');
      await page.waitForTimeout(1000);
    }

    // 4. Fill personal details using input name selectors
    const firstNameInput = page.locator('input[name="firstname"]');
    await expect(firstNameInput).toBeVisible({ timeout: 10000 });
    await firstNameInput.fill('John');
    await page.locator('input[name="lastname"]').fill('Doe');
    await page.locator('input[name="email"]').fill('john@example.com');

    // 5. Fill shipping address
    await page.locator('input[name="shipping_address_1"], input[name="address_1"]').first().fill('123 Main St');
    await page.locator('input[name="shipping_city"], input[name="city"]').first().fill('New York');
    await page.locator('input[name="shipping_postcode"], input[name="postcode"]').first().fill('10001');

    // Verify fields were filled
    await expect(firstNameInput).toHaveValue('John');
  });
});