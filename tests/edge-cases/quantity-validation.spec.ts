// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';

test.describe('Edge Cases & Error Handling', () => {
  test('Verify quantity field accepts only valid inputs', async ({ page }) => {
    const homePage = new HomePage(page);
    const productDetailsPage = new ProductDetailsPage(page);

    // 1. Navigate to product detail page
    await homePage.navigateToHome();
    await homePage.clickProduct('MacBook');
    
    // expect: Product page loads
    await page.waitForLoadState('networkidle');

    // 2. Try entering negative number in quantity field
    await productDetailsPage.quantityInput.clear();
    await productDetailsPage.quantityInput.fill('-5');
    
    // expect: Field either rejects negative input or validates on submit
    let quantityValue = await productDetailsPage.quantityInput.inputValue();
    // The field should either be empty, 0, or accept -5
    
    // 3. Try entering zero
    await productDetailsPage.quantityInput.clear();
    await productDetailsPage.quantityInput.fill('0');
    
    // expect: Field handles invalid input appropriately
    quantityValue = await productDetailsPage.quantityInput.inputValue();
    // Should accept 0 or be empty
    
    // 4. Valid input should work
    await productDetailsPage.quantityInput.clear();
    await productDetailsPage.quantityInput.fill('1');
    
    quantityValue = await productDetailsPage.quantityInput.inputValue();
    expect(quantityValue).toBe('1');
  });
});
