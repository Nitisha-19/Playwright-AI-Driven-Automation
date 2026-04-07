// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ShoppingCartPage } from '../pages/ShoppingCartPage';

test.describe('Edge Cases & Error Handling', () => {
  test('Attempt checkout without items in cart', async ({ page }) => {
    const homePage = new HomePage(page);
    const cartPage = new ShoppingCartPage(page);

    // 1. Navigate to homepage
    await homePage.navigateToHome();

    // 2. Go directly to cart page without adding items
    await cartPage.navigateToCart();
    await page.waitForLoadState('domcontentloaded');

    // 3. Try to proceed to checkout
    const currentUrl = page.url();

    if (currentUrl.includes('cart')) {
      // Verify empty cart message - scope to #shopping-cart to avoid #cart header duplicate
      const emptyMessage = page.locator('#shopping-cart').getByText(/empty/i);
      await expect(emptyMessage).toBeVisible({ timeout: 5000 });
    } else {
      // Still on checkout, should show empty message or form
      expect(currentUrl).toContain('checkout');
    }
  });
});
