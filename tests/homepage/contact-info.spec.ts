// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Homepage & Navigation', () => {
  test('Test contact information display', async ({ page }) => {
    const homePage = new HomePage(page);

    // 1. Navigate to homepage
    await homePage.navigateToHome();
    
    // expect: Homepage loads successfully
    expect(page.url()).toContain('cloudberrystore.services');

    // 2. Verify contact phone number is displayed in header
    // expect: Phone number '123456789' is visible in top navigation
    await expect(page.getByText(/123456789/)).toBeVisible({ timeout: 10000 });
    
    // expect: Contact link is accessible
    const contactLink = page.getByRole('link', { name: /Contact/ });
    await expect(contactLink).toBeVisible();
  });
});
