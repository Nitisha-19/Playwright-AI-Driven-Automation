// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';

test.describe('Product Details & Reviews', () => {
  test('View product rating and reviews', async ({ page }) => {
    const homePage = new HomePage(page);
    const productDetailsPage = new ProductDetailsPage(page);

    // 1. Navigate to a product detail page
    await homePage.navigateToHome();
    await homePage.clickProduct('MacBook');
    
    // expect: Product details page loads
    await page.waitForLoadState('networkidle');

    // 2. Verify product rating section is displayed
    // expect: Star rating is visible
    const ratingElement = page.locator('.rating');
    await expect(ratingElement.first()).toBeVisible({ timeout: 5000 });
    
    // expect: Review count is shown (e.g., '0 reviews')
    const reviewCount = page.getByText(/\d+\s+review/i);
    await expect(reviewCount).toBeVisible({ timeout: 5000 });
    
    // expect: 'Write a review' link is available
    const writeReviewLink = page.getByRole('link', { name: /Write a review|Write review/i });
    await expect(writeReviewLink).toBeVisible({ timeout: 5000 });

    // 3. Click on 'Write a review' link
    await writeReviewLink.click();
    
    // expect: Review submission interface opens or page scrolls to review form
    const reviewForm = page.locator('form').filter({ hasText: /review|rating/i });
    await expect(reviewForm.first()).toBeVisible({ timeout: 5000 });
  });
});
