// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';

test.describe('Product Details & Reviews', () => {
  test('View product images and thumbnails', async ({ page }) => {
    const homePage = new HomePage(page);
    const productDetailsPage = new ProductDetailsPage(page);

    // 1. Navigate to MacBook product page directly
    await page.goto('https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=43');
    await page.waitForLoadState('domcontentloaded');

    // expect: Product page loads with title
    await expect(productDetailsPage.productTitle).toBeVisible({ timeout: 10000 });

    // expect: Main product image is visible
    const mainImage = page.locator('.col-sm-8 img, .magnific-popup img, .product-layout img').first();
    await expect(mainImage).toBeVisible({ timeout: 5000 });

    
    // Verify the main image has a src attribute (is a real image)
    const imgSrc = await mainImage.getAttribute('src');
    expect(imgSrc).toBeTruthy();
  });
});
