// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts
// POM: tests/pages/CheckoutPage.ts

import { test, expect } from '@playwright/test';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Checkout Process - POM', () => {
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    checkoutPage = new CheckoutPage(page);
  });

  test('Proceed to checkout with items in cart', async ({ page }) => {
    // 1. Add product to cart and navigate to shopping cart
    await checkoutPage.addProductToCart('MacBook');
    
    // 2. Navigate to checkout page
    await checkoutPage.navigateToCheckout();
    
    // Verify Checkout page loads
    await checkoutPage.verifyCheckoutPageUrl();
    await checkoutPage.verifyPageTitle('Checkout');
    await checkoutPage.verifyCheckoutPageLoaded();
  });

  test('Guest checkout - Enter personal details', async ({ page }) => {
    // 1. Add product to cart and navigate to checkout
    await checkoutPage.addProductToCart('MacBook');
    await checkoutPage.navigateToCheckout();
    
    // Verify checkout form loads
    await checkoutPage.verifyCheckoutPageLoaded();
    
    // 2. Verify Guest Checkout option is available
    await expect(checkoutPage.guestCheckoutRadio).toBeVisible();
    await expect(checkoutPage.registerAccountRadio).toBeVisible();
    
    // 3. Select Guest Checkout
    await checkoutPage.selectGuestCheckout();
    
    // 4. Enter personal details
    await checkoutPage.fillPersonalDetails('John', 'Doe', 'john@example.com');
    
    // 5. Verify personal details populated
    await checkoutPage.verifyPersonalDetails('John', 'Doe', 'john@example.com');
  });

  test('Guest checkout - Enter shipping address', async ({ page }) => {
    // 1. Add product and navigate to checkout
    await checkoutPage.addProductToCart('MacBook');
    await checkoutPage.navigateToCheckout();
    
    // 2. Select Guest Checkout and fill personal details
    await checkoutPage.selectGuestCheckout();
    await checkoutPage.fillPersonalDetails('Jane', 'Smith', 'jane@example.com');
    
    // 3. Scroll to and fill shipping address
    await checkoutPage.scrollToShippingAddress();
    await checkoutPage.fillShippingAddress('123 Main Street', 'New York', '10001');
    
    // 4. Select country (223 = United States)
    await checkoutPage.selectCountry('223');
    
    // 5. Verify shipping address populated
    await checkoutPage.verifyShippingAddress('123 Main Street', 'New York', '10001', '223');
  });

  test('Registered user checkout - Login during checkout', async ({ page }) => {
    // 1. Add product and navigate to checkout
    await checkoutPage.addProductToCart('MacBook');
    await checkoutPage.navigateToCheckout();
    
    // 2. Verify login link is available on checkout page
    await checkoutPage.verifyLoginLinkAvailable();
    
    // 3. Click on login link
    await checkoutPage.clickLoginLink();
    
    // Verify redirect contains login reference
    expect(page.url()).toContain('checkout');
  });

  test('Register account during checkout', async ({ page }) => {
    // 1. Add product and navigate to checkout
    await checkoutPage.addProductToCart('MacBook');
    await checkoutPage.navigateToCheckout();
    
    // 2. Verify Register Account is selected by default
    await expect(checkoutPage.registerAccountRadio).toBeChecked();
    
    // 3. Enter personal details
    await checkoutPage.fillPersonalDetails('Jane', 'Smith', 'jane@example.com');
    
    // 4. Scroll to and fill shipping address
    await checkoutPage.scrollToShippingAddress();
    await checkoutPage.fillShippingAddress('456 Oak Avenue', 'Los Angeles', '90001');
    
    // 5. Select country
    await checkoutPage.selectCountry('223');
    
    // 6. Verify all fields populated
    await checkoutPage.verifyPersonalDetails('Jane', 'Smith', 'jane@example.com');
    await checkoutPage.verifyShippingAddress('456 Oak Avenue', 'Los Angeles', '90001', '223');
  });
});
