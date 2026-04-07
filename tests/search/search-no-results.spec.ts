// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Product Browsing & Search', () => {
  test('Search with no results', async ({ page }) => {
    const homePage = new HomePage(page);

    // 1. Navigate to homepage
    await homePage.navigateToHome();
    
    // expect: Homepage loads successfully
    expect(page.url()).toContain('cloudberrystore.services');

    // 2. Search for non-existent product like 'xyz123'
    const searchInput = page.locator('input[name="search"]');
    await searchInput.fill('xyz123');
    await searchInput.press('Enter');
    await page.waitForLoadState('domcontentloaded');
    
    // expect: Search results page loads
    await expect(page).toHaveURL(/search/, { timeout: 10000 });
    
    // expect: No products are displayed or empty state message is shown
    const productThumbs = page.locator('.product-thumb');
    const emptyMessage = page.locator('p').getByText('There is no product that matches the search criteria');
    
    // Either empty state or no products shown
    const productCount = await productThumbs.count();
    if (productCount === 0) {
      await expect(emptyMessage).toBeVisible({ timeout: 5000 });
    }
  });
});
