// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Category & Product Filtering', () => {
  test('Browse Phones & PDAs category', async ({ page }) => {
    const homePage = new HomePage(page);

    // 1. Navigate to homepage
    await homePage.navigateToHome();
    
    // expect: Homepage loads successfully
    expect(page.url()).toContain('cloudberrystore.services');

    // 2. Click on 'Phones & PDAs' category
    await homePage.navigateToCategory('Phones & PDAs');
    
    // expect: Phones & PDAs category page loads
    await page.waitForLoadState('networkidle');
    
    // expect: Product list displays phone products
    const productCards = page.locator('.product-thumb');
    await expect(productCards.first()).toBeVisible({ timeout: 10000 });
  });
});
