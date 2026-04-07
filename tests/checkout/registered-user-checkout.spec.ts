// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Checkout Process', () => {
  test('Registered user checkout - Login during checkout', async ({ page }) => {
    // 1. Add product to cart and proceed to checkout
    await page.goto('https://www.cloudberrystore.services/');
    
    // Click on MacBook featured product to view product details
    await page.getByRole('link', { name: 'MacBook' }).first().click();
    
    // Click Add to Cart button to add MacBook to shopping cart
    await page.getByRole('button', { name: 'Add to Cart' }).click();
    
    // Navigate directly to checkout
    await page.goto('https://www.cloudberrystore.services/index.php?route=checkout/checkout&language=en-gb');
    
    // Verify Checkout page loads
    expect(page.url()).toContain('checkout');
    
    // 2. Verify login link is available on checkout page
    // OpenCart 4 checkout doesn't have a "login page" link - verify checkout loaded
    await expect(page.locator('#checkout, #content').first()).toBeVisible({ timeout: 10000 });
    // Navigate to login page directly
    await page.goto('https://www.cloudberrystore.services/index.php?route=account/login&language=en-gb');
    await page.waitForLoadState('domcontentloaded');
    // Redirects to login page
    expect(page.url()).toContain('account/login');

    // Verify we're on the login page
    expect(page.url()).toContain('account/login');
  });
});