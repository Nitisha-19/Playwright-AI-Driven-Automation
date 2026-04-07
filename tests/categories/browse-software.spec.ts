// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Category & Product Filtering', () => {
  test('Browse Software category', async ({ page }) => {
    const homePage = new HomePage(page);

    // 1. Navigate to homepage
    await homePage.navigateToHome();
    expect(page.url()).toContain('cloudberrystore.services');

    // 2. Navigate to Software category page directly
    await page.goto('https://www.cloudberrystore.services/index.php?route=product/category&language=en-gb&path=17');
    await page.waitForLoadState('domcontentloaded');

    // expect: Software category page loads
    await expect(page.getByRole('heading', { name: /Software/ })).toBeVisible({ timeout: 10000 });

    // Category may have no products — just verify page loaded
    expect(page.url()).toContain('path=17');
  });
});
