// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Edge Cases & Error Handling', () => {
  test('Verify price display with and without tax', async ({ page }) => {
    const homePage = new HomePage(page);

    // 1. Navigate to a product page directly (MacBook, product_id=43)
    await page.goto('https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=43');
    await page.waitForLoadState('domcontentloaded');

    // 2. Verify price information is shown on the product page
    // OpenCart shows prices in a list with "Price", "Ex Tax" labels
    const priceArea = page.locator('.price-group, #product ul.list-unstyled, .product-info ul.list-unstyled').first();

    // If the specific container doesn't exist, fall back to checking text on the page
    const hasPrice = await page.getByText(/\$\d+/).first().isVisible({ timeout: 10000 }).catch(() => false);
    expect(hasPrice).toBeTruthy();

    // 3. Check for tax-related text
    const pageText = await page.locator('body').textContent();
    const hasTaxInfo = /ex\s*tax|excl|incl|tax/i.test(pageText || '');
    expect(hasTaxInfo).toBeTruthy();
  });
});
