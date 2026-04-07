// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Category & Product Filtering', () => {
  test('Browse products by category - Laptops & Notebooks', async ({ page }) => {
    const homePage = new HomePage(page);

    // 1. Navigate to homepage
    await homePage.navigateToHome();
    expect(page.url()).toContain('cloudberrystore.services');

    // 2. Navigate to Laptops & Notebooks category page directly
    await page.goto('https://www.cloudberrystore.services/index.php?route=product/category&language=en-gb&path=18');
    await page.waitForLoadState('domcontentloaded');

    // expect: Page heading shows 'Laptops & Notebooks'
    await expect(page.getByRole('heading', { name: /Laptops/ })).toBeVisible({ timeout: 10000 });

    // expect: Product list displays available laptop products
    const productCards = page.locator('.product-thumb');
    await expect(productCards.first()).toBeVisible({ timeout: 10000 });

    // 3. Verify laptop products are displayed correctly
    const productCount = await productCards.count();
    expect(productCount).toBeGreaterThan(0);
  });
});
