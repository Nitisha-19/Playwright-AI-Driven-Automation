// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Homepage & Navigation', () => {
  test('Verify homepage loads with featured products', async ({ page }) => {
    const homePage = new HomePage(page);

    // 1. Navigate to https://www.cloudberrystore.services/
    await homePage.navigateToHome();
    
    // expect: Homepage loads successfully
    expect(page.url()).toContain('cloudberrystore.services');
    
    // expect: Featured products section is displayed
    await expect(homePage.featuredHeading).toBeVisible({ timeout: 10000 });
    
    // expect: Multiple product cards are visible with product names and prices
    const productCards = page.locator('.product-thumb');
    const count = await productCards.count();
    expect(count).toBeGreaterThan(0);
    
    // expect: Page title shows 'Your store of fun'
    expect(await homePage.getPageTitle()).toContain('Your store of fun');

    // 2. Verify header elements are present
    // expect: Company logo is displayed
    await expect(homePage.logo).toBeVisible();
    
    // expect: Search bar is visible
    await expect(homePage.searchBox).toBeVisible();
    
    // expect: Shopping cart icon shows '0 item(s) - $0.00'
    await expect(homePage.cartIcon).toBeVisible();
    
    // expect: Wishlist link shows 0 items
    await expect(homePage.wishlistLink).toBeVisible();

    // 3. Verify main navigation menu displays all categories
    await homePage.verifyAllCategoriesVisible();
    
    // expect: Desktops category link is displayed
    await expect(homePage.desktopsLink).toBeVisible();
    
    // expect: Laptops & Notebooks category link is displayed
    await expect(homePage.laptopsLink).toBeVisible();
    
    // expect: Components category link is displayed
    await expect(homePage.componentsLink).toBeVisible();
    
    // expect: Tablets category link is displayed
    await expect(homePage.tabletsLink).toBeVisible();
    
    // expect: Software category link is displayed
    await expect(homePage.softwareLink).toBeVisible();
    
    // expect: Phones & PDAs category link is displayed
    await expect(homePage.phonesLink).toBeVisible();
    
    // expect: Cameras category link is displayed
    await expect(homePage.camerasLink).toBeVisible();
    
    // expect: MP3 Players category link is displayed
    await expect(homePage.mp3Link).toBeVisible();
  });
});
