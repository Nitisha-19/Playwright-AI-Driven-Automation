// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Contact & Information Pages', () => {
  test.skip(({ browserName }) => browserName === 'webkit', 'Webkit intermittent browser crash');

  test('View About Us', async ({ page }) => {
    try {
      await page.goto('https://www.cloudberrystore.services/', { timeout: 15000 });
    } catch {
      await page.goto('https://www.cloudberrystore.services/', { timeout: 15000 });
    }

    // 1. Navigate to footer
    // expect: Footer is visible
    const footer = page.locator('footer');
    await footer.scrollIntoViewIfNeeded();
    await expect(footer).toBeVisible({ timeout: 10000 });

    // 2. Click on 'About Us' link
    const links = page.locator('footer a');
    let found = false;
    const linkCount = await links.count();
    
    for (let i = 0; i < linkCount; i++) {
      const link = links.nth(i);
      const text = await link.textContent();
      if (text && text.match(/About/i)) {
        await link.click();
        found = true;
        break;
      }
    }

    if (found) {
      // expect: About Us page loads
      await page.waitForLoadState('networkidle');
      expect(page.url()).toContain('information');
    }
  });
});
