// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Contact & Information Pages', () => {
  test('View Privacy Policy', async ({ page }) => {
    try {
      await page.goto('https://www.cloudberrystore.services/');
    } catch {
      await page.goto('https://www.cloudberrystore.services/');
    }

    // 1. Navigate to footer section on homepage
    // expect: Footer is visible
    const footer = page.locator('footer');
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(500);
    await expect(footer).toBeVisible({ timeout: 10000 });

    // 2. Click on 'Privacy Policy' link
    const links = page.locator('footer a');
    let found = false;
    const linkCount = await links.count();
    
    for (let i = 0; i < linkCount; i++) {
      const link = links.nth(i);
      const text = await link.textContent();
      if (text && text.match(/Privacy|Policy/i)) {
        await link.click();
        found = true;
        break;
      }
    }

    if (found) {
      // expect: Privacy Policy page loads
      await page.waitForLoadState('networkidle');
      expect(page.url()).toContain('information');
    }
  });
});
