// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('User Account Management', () => {
  test('Account registration page displays form', async ({ page }) => {
    // 1. Navigate to registration page
    await page.goto('https://www.cloudberrystore.services/index.php?route=account/register&language=en-gb');
    await page.waitForLoadState('domcontentloaded');

    expect(page.url()).toContain('account/register');

    const pageTitle = await page.title();
    expect(pageTitle).toContain('Account');

    // 2. Verify registration form fields
    const firstNameField = page.locator('input[name="firstname"]');
    await expect(firstNameField).toBeVisible({ timeout: 10000 });

    const lastNameField = page.locator('input[name="lastname"]');
    await expect(lastNameField).toBeVisible({ timeout: 10000 });

    const emailField = page.locator('input[name="email"]');
    await expect(emailField).toBeVisible({ timeout: 10000 });

    // Password field
    const passwordField = page.locator('input[type="password"]').first();
    await expect(passwordField).toBeVisible({ timeout: 10000 });
  });
});
