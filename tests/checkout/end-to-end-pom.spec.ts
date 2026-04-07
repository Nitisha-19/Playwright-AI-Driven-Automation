// spec: test-plans/cloudberry-store-test-plan.plan.md
// Complete End-to-End Tests using Page Object Model (POM)
// Refactored for stability, proper waits, and consistent POM usage

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import { ShoppingCartPage } from '../pages/ShoppingCartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Cloudberry Store - Complete E2E Journey using POM', () => {

  test('Complete purchase flow: Browse -> Add to Cart -> Checkout (Guest)', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigateToHome();
    await homePage.verifyHomePageLoaded();

    await homePage.clickProduct('MacBook');

    const productPage = new ProductDetailsPage(page);
    await productPage.verifyProductDetailsLoaded('MacBook');
    await productPage.clickAddToCart();

    const cartPage = new ShoppingCartPage(page);
    await cartPage.navigateToCart();
    await cartPage.verifyProductInCart('MacBook');
    await cartPage.clickCheckout();

    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.verifyCheckoutPageLoaded();
    await checkoutPage.selectGuestCheckout();
    await checkoutPage.fillPersonalDetails('John', 'Doe', 'john@example.com');
    await checkoutPage.scrollToShippingAddress();
    await checkoutPage.fillShippingAddress('123 Main Street', 'New York', '10001');
    await checkoutPage.selectCountry('223');
  });

  test('Browse categories', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigateToHome();
    await homePage.verifyHomePageLoaded();
    await homePage.verifyAllCategoriesVisible();
  });

  test('Search products', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigateToHome();
    await homePage.searchProduct('iPhone');
    await expect(page).toHaveURL(/search/);
  });

  test('Currency selector', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigateToHome();
    await homePage.clickCurrencySelector();
   
  });

  test('Product details page', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigateToHome();
    await homePage.clickProduct('MacBook');

    const productPage = new ProductDetailsPage(page);
    await productPage.verifyProduct('MacBook');
  });

  test('Register account during checkout', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.addProductToCart('MacBook');
    await checkoutPage.navigateToCheckout();
    await checkoutPage.verifyCheckoutPageLoaded();
    await expect(checkoutPage.registerAccountRadio).toBeChecked();

    await checkoutPage.fillPersonalDetails('Jane', 'Smith', 'jane@example.com');
    await checkoutPage.scrollToShippingAddress();
    await checkoutPage.fillShippingAddress('456 Oak Avenue', 'Los Angeles', '90001');
    await checkoutPage.selectCountry('223');
  });

  test('Login during checkout', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.addProductToCart('MacBook');
    await checkoutPage.navigateToCheckout();
    await checkoutPage.verifyLoginLinkAvailable();
    await checkoutPage.clickLoginLink();
    await expect(page).toHaveURL(/login/);
  });

  test('Contact info visible', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigateToHome();
    await homePage.verifyContactInfoVisible('123456789');
  });

  test('Search products with custom method', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigateToHome();
    await homePage.searchProduct('iPhone');
    await expect(page).toHaveURL(/search/);
  });

});