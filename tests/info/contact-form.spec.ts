// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Contact & Information Pages', () => {
  test('Contact form displays correctly', async ({ page }) => {
    // 1. Navigate to Contact Us page
    await page.goto('https://www.cloudberrystore.services/index.php?route=information/contact&language=en-gb');
    
    // expect: Contact Us page loads
    await page.waitForLoadState('domcontentloaded');
    expect(page.url()).toContain('contact');

    // 2. Verify contact form elements
    // expect: Name input field is displayed
    const nameField = page.locator('input[name="name"], input[placeholder*="Name"]').first();
    await expect(nameField).toBeVisible({ timeout: 10000 });
    
    // expect: Email input field is displayed
    const emailField = page.locator('input[name="email"], input[type="email"]').first();
    await expect(emailField).toBeVisible({ timeout: 10000 });
    
    // expect: Message textarea is displayed
    const messageField = page.locator('textarea[name*="message"], textarea[name*="enquiry"]').first();
    await expect(messageField).toBeVisible({ timeout: 10000 });
    
    // expect: Send button is available
    const sendButton = page.getByRole('button', { name: /Send|Submit/i });
    await expect(sendButton).toBeVisible({ timeout: 10000 });
  });
});
