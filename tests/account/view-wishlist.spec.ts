// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('User Account Management', () => {
  test('View wishlist', async ({ page }) => {
    const homePage = new HomePage(page);

    // 1. Navigate to homepage
    await homePage.navigateToHome();
    expect(page.url()).toContain('cloudberrystore.services');

    // 2. Click on 'Wish List' link in header showing '(0)'
    await expect(homePage.wishlistLink).toBeVisible({ timeout: 10000 });
    await homePage.wishlistLink.click();

    // Wishlist requires login — verify redirect to login page
    await page.waitForLoadState('domcontentloaded');
    const currentUrl = page.url();
    expect(currentUrl).toContain('account/login');

    // Verify the login page loaded (user must log in to view wishlist)
    await expect(page.locator('input[name="email"]')).toBeVisible({ timeout: 10000 });
  });
});
