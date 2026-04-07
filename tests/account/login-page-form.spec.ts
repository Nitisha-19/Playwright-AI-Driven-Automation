// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('User Account Management', () => {
  test('Account login page displays form', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Navigate to login page directly
    await loginPage.navigateToLogin();
    
    // expect: Login page loads
    expect(page.url()).toContain('account/login');
    
    // expect: Page title shows 'Account Login'
    const pageTitle = await page.title();
    expect(pageTitle).toContain('Account Login');

    // 2. Verify login form elements
    // expect: Email/Username input field is displayed
    await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });
    
    // expect: Password input field is displayed
    await expect(loginPage.passwordInput).toBeVisible({ timeout: 10000 });
    
    // expect: Login button is visible
    await expect(loginPage.loginButton).toBeVisible({ timeout: 10000 });
    
    // expect: Register link is available
    await expect(loginPage.registerLink).toBeVisible({ timeout: 10000 });
  });
});
