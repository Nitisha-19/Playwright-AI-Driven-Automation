// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';

test.describe('Product Details & Reviews', () => {
  test('View product details page', async ({ page }) => {
    const homePage = new HomePage(page);
    const productDetailsPage = new ProductDetailsPage(page);

    // 1. Navigate to homepage
    await homePage.navigateToHome();
    
    // expect: Homepage loads successfully
    expect(page.url()).toContain('cloudberrystore.services');

    // 2. Click on a featured product (MacBook)
    await homePage.clickProduct('MacBook');
    
    // expect: Product details page loads
    await page.waitForLoadState('networkidle');
    
    // expect: Page title shows product name (MacBook)
    expect(await page.title()).toContain('MacBook');

    // 3. Verify product information is displayed
    // expect: Product title is displayed prominently
    await expect(productDetailsPage.productTitle).toBeVisible();
    
    // expect: Product price is shown ($602.00)
    const priceElement = page.getByText(/\$\d+/).first();
    await expect(priceElement).toBeVisible({ timeout: 5000 });
    
    // expect: Availability status shows 'In Stock'
    await productDetailsPage.verifyInStock();
    
    // expect: Product code is visible (Product 16)
    await expect(page.getByText(/Product/)).toBeVisible();

    // 4. Verify brand information is displayed
    // expect: Brand name 'Apple' is shown as clickable link
    await expect(page.getByRole('link', { name: /Apple/ })).toBeVisible({ timeout: 5000 });
    
    // expect: Reward Points are displayed (600)
    await expect(page.getByText(/Reward/)).toBeVisible({ timeout: 5000 });
  });
});
