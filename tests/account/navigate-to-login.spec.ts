// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('User Account Management', () => {
  test('Navigate to account login page', async ({ page }) => {
    const homePage = new HomePage(page);

    // 1. Navigate to homepage
    await homePage.navigateToHome();
    
    // expect: Homepage loads successfully
    expect(page.url()).toContain('cloudberrystore.services');

    // 2. Click on 'My Account' dropdown in header
    const myAccountDropdown = page.locator('a.dropdown-toggle').filter({ hasText: /My Account/i });
    await expect(myAccountDropdown).toBeVisible({ timeout: 10000 });
    await myAccountDropdown.dispatchEvent('click');
    
    // Wait for dropdown to open
    await page.waitForTimeout(500);

    // 3. Verify login option is available
    // expect: Login option is visible in dropdown or account submenu
    const loginOption = page.getByRole('link', { name: /Login|Sign In/i }).first();
    await expect(loginOption).toBeVisible({ timeout: 5000 });
  });
});
