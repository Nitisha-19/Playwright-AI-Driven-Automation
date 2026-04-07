// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Product Browsing & Search', () => {
  test('Search for product by name', async ({ page }) => {
    const homePage = new HomePage(page);

    // 1. Navigate to homepage
    await homePage.navigateToHome();
    
    // expect: Homepage loads successfully
    expect(page.url()).toContain('cloudberrystore.services');

    // 2. Click on search input field
    // expect: Search field is focused and ready for input
    await homePage.searchBox.focus();
    await expect(homePage.searchBox).toBeFocused();

    // 3. Type 'iPhone' in search field and press Enter
    await homePage.searchBox.fill('iPhone');
    await homePage.searchBox.press('Enter');
    
    // expect: Page redirects to search results page
    await expect(page).toHaveURL(/search/, { timeout: 10000 });
    
    // expect: URL contains 'search=iPhone'
    expect(page.url()).toContain('iPhone');
    
    // expect: Search results display matching products
    const productThumbs = page.locator('.product-thumb');
    await expect(productThumbs.first()).toBeVisible({ timeout: 10000 });
    
    // expect: Product list displays products containing 'iPhone' in name
    const count = await productThumbs.count();
    expect(count).toBeGreaterThan(0);
  });
});
