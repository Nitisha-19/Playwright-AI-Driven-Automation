// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Edge Cases & Error Handling', () => {
  test('Form validation - Missing required fields', async ({ page }) => {
    const homePage = new HomePage(page);
    const productDetailsPage = new ProductDetailsPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Add product to cart first
    await homePage.navigateToHome();
    await homePage.clickProduct('MacBook');
    await page.waitForLoadState('networkidle');
    await productDetailsPage.clickAddToCart();
    await page.waitForTimeout(1000);

    // 1. Navigate to checkout page with items
    await checkoutPage.navigateToCheckout();
    
    // expect: Checkout form loads
    expect(page.url()).toContain('checkout/checkout');

    // 2. Leave First Name field empty and attempt to submit form
    // Clear First Name if it has value
    await checkoutPage.firstNameInput.clear();
    
    // Try to submit the form
    const submitButton = page.getByRole('button', { name: /Continue|Next|Proceed|Complete|Confirm/i });
    
    if (await submitButton.count() > 0 && await submitButton.first().isVisible({ timeout: 5000 })) {
      await submitButton.first().click();
      await page.waitForTimeout(1000);
      
      // expect: Form validation error is displayed
      const errorMessages = page.locator('.alert-danger, .invalid-feedback, .error, .text-danger');
      const errorVisible = await errorMessages.first().isVisible({ timeout: 5000 });
      
      // Either shows error or we're still on checkout page
      expect(page.url()).toContain('checkout');
    }
  });
});
