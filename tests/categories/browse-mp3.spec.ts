// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Category & Product Filtering', () => {
  test('Browse MP3 Players category', async ({ page }) => {
    const homePage = new HomePage(page);

    // 1. Navigate to homepage
    await homePage.navigateToHome();
    
    // expect: Homepage loads successfully
    expect(page.url()).toContain('cloudberrystore.services');

    // 2. Click on 'MP3 Players' category
    await homePage.navigateToCategory('MP3 Players');
    
    // expect: MP3 Players category page loads
    await page.waitForLoadState('networkidle');
    
    // expect: Product list displays MP3 player products
    const productCards = page.locator('.product-thumb');
    await expect(productCards.first()).toBeVisible({ timeout: 10000 });
  });
});
