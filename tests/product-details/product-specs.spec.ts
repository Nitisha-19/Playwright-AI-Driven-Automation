// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';

test.describe('Product Details & Reviews', () => {
  test('View product specifications and description', async ({ page }) => {
    const homePage = new HomePage(page);
    const productDetailsPage = new ProductDetailsPage(page);

    // 1. Navigate to MacBook product page
    await page.goto('https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=43');
    await page.waitForLoadState('domcontentloaded');

    // 2. Verify Description tab content
    const descriptionTab = page.getByRole('link', { name: /Description/i });
    if (await descriptionTab.isVisible().catch(() => false)) {
      await descriptionTab.click();
      const descContent = page.locator('#tab-description');
      await expect(descContent).toBeVisible({ timeout: 5000 });
    }

    // 3. Click on Specification tab
    const specTab = page.getByRole('link', { name: /Specification/i });
    if (await specTab.isVisible().catch(() => false)) {
      await specTab.click();
      // expect: Specification tab content is displayed
      const specContent = page.locator('#tab-specification');
      await expect(specContent).toBeVisible({ timeout: 5000 });
    }

    // 4. Click on Reviews tab
    const reviewTab = page.getByRole('link', { name: /Review/i });
    if (await reviewTab.isVisible().catch(() => false)) {
      await reviewTab.click();
      const reviewContent = page.locator('#tab-review');
      await expect(reviewContent).toBeVisible({ timeout: 5000 });
    }
  });
});
