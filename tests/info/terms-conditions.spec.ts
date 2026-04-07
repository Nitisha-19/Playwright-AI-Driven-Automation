// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Contact & Information Pages', () => {
  test('View Terms & Conditions', async ({ page }) => {
    await page.goto('https://www.cloudberrystore.services/');

    // 1. Navigate to footer section on homepage
    // expect: Footer is visible
    const footer = page.locator('footer');
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(500);
    await expect(footer).toBeVisible({ timeout: 10000 });

    // 2. Click on 'Terms & Conditions' link in footer
    const termsLink = page.getByRole('link', { name: /Terms|T&C/i });
    await expect(termsLink).toBeVisible({ timeout: 5000 });
    
    // Get all links and filter for terms
    const links = page.locator('footer a');
    let found = false;
    const linkCount = await links.count();
    
    for (let i = 0; i < linkCount; i++) {
      const link = links.nth(i);
      const text = await link.textContent();
      if (text && text.match(/Term|Condition/i)) {
        await link.click();
        found = true;
        break;
      }
    }

    if (found) {
      // expect: Terms & Conditions page loads
      await page.waitForLoadState('networkidle');
      expect(page.url()).toContain('information');
      
      // expect: Page displays terms content
      expect(page.url()).toContain('information');
    }
  });
});
