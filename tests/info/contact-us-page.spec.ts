// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Contact & Information Pages', () => {
  test('Navigate to Contact Us page', async ({ page }) => {
    // Navigate to Contact Us page directly via URL
    await page.goto('https://www.cloudberrystore.services/index.php?route=information/contact&language=en-gb');
    await page.waitForLoadState('domcontentloaded');

    // 1. Verify we're on the contact page
    expect(page.url()).toContain('contact');
  });
});
