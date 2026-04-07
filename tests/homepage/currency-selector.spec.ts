// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Homepage & Navigation', () => {
  test('Test top navigation currency selector', async ({ page }) => {
    const homePage = new HomePage(page);

    // 1. Navigate to homepage
    await homePage.navigateToHome();
    
    // expect: Homepage loads successfully
    expect(page.url()).toContain('cloudberrystore.services');

    // 2. Verify currency selector dropdown displays
    // expect: Currency dropdown is visible in top navigation
    await expect(homePage.currencySelector).toBeVisible({ timeout: 10000 });
    
    // expect: Current currency is displayed
    await expect(homePage.currencySelector).toContainText(/\$|€|£|Currency/);

    // 3. Click on currency selector
    await homePage.clickCurrencySelector();
    
    // expect: Currency options are displayed
    const currencyOptions = page.locator('.dropdown-menu li');
    await expect(currencyOptions.first()).toBeVisible({ timeout: 5000 });
  });
});
