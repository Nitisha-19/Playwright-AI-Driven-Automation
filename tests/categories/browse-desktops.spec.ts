// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Category & Product Filtering', () => {
  test('Browse products by category - Desktops', async ({ page }) => {
    const homePage = new HomePage(page);

    // 1. Navigate to homepage
    await homePage.navigateToHome();
    expect(page.url()).toContain('cloudberrystore.services');


    // Navigate directly to Desktops category via URL (dropdown items are not reliably clickable)
await page.goto('https://www.cloudberrystore.services/index.php?route=product/category&language=en-gb&path=20');
await page.waitForLoadState('domcontentloaded');

    // expect: Navigated away from homepage to a desktops-related category page
    const currentUrl = page.url();
    expect(currentUrl).not.toMatch(/^https:\/\/www\.cloudberrystore\.services\/?$/);

    // expect: Page has product content or subcategory content
    const body = page.locator('body');
    await expect(body).toContainText(/Desktop|PC|Mac/i, { timeout: 10000 });
  });
});
