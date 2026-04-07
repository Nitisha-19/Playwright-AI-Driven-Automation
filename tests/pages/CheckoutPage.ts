import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  // Checkout type selectors
  readonly guestCheckoutRadio = this.page.getByRole('radio', { name: 'Guest Checkout' });
  readonly registerAccountRadio = this.page.getByRole('radio', { name: 'Register Account' });

  // Personal details
  readonly firstNameInput = this.page.getByRole('textbox', { name: '* First Name' });
  readonly lastNameInput = this.page.getByRole('textbox', { name: '* Last Name' });
  readonly emailInput = this.page.getByRole('textbox', { name: '* E-Mail' });

  // Shipping address
  readonly addressInput = this.page.getByRole('textbox', { name: '* Address' });
  readonly cityInput = this.page.getByRole('textbox', { name: '* City' });
  readonly postCodeInput = this.page.locator('input[name="shipping_postcode"], input[name="postcode"], #input-shipping-postcode, #input-payment-postcode');
  readonly countrySelect = this.page.getByLabel('Country');

  // Page elements
  readonly personalDetailsHeading = this.page.getByText('Your Personal Details');
  readonly shippingAddressSection = this.page.locator('text=Shipping Address');
  readonly loginPageLink = this.page.getByRole('link', { name: /login/i });

  constructor(page: Page) {
    super(page);
  }

  // Navigate to checkout page
  async navigateToCheckout() {
    await this.goto('https://www.cloudberrystore.services/index.php?route=checkout/checkout&language=en-gb');
    await this.page.waitForLoadState('domcontentloaded');
    await expect(this.page.locator('#checkout, #content').first()).toBeVisible({ timeout: 10000 });
  }

  // Add product to cart
  async addProductToCart(productName: string) {
    // Navigate directly to MacBook product page to avoid firefox click issues
    const productIds: Record<string, number> = { 'MacBook': 43, 'iPhone': 40 };
    const productId = productIds[productName] || 43;
    await this.page.goto(`https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=${productId}`);
    await this.page.waitForLoadState('domcontentloaded');

    const addToCartButton = this.page.getByRole('button', { name: 'Add to Cart' });
    await expect(addToCartButton).toBeVisible({ timeout: 10000 });
    await this.page.evaluate((id) => {
      fetch(`index.php?route=checkout/cart.add&language=en-gb`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `product_id=${id}&quantity=1`
      });
    }, productId);
    await this.page.waitForTimeout(1000);
  }

  // Select guest checkout
  async selectGuestCheckout() {
    await expect(this.guestCheckoutRadio).toBeVisible();
    await this.guestCheckoutRadio.dispatchEvent('click');
    await expect(this.guestCheckoutRadio).toBeChecked({ timeout: 5000 });
  }

  // Select register account
  async selectRegisterAccount() {
    await expect(this.registerAccountRadio).toBeVisible();
    await this.registerAccountRadio.check();
    await expect(this.registerAccountRadio).toBeChecked();
  }

  // Fill personal details
  async fillPersonalDetails(firstName: string, lastName: string, email: string) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.emailInput.fill(email);
  }

  async verifyPersonalDetails(firstName: string, lastName: string, email: string) {
    await expect(this.firstNameInput).toHaveValue(firstName);
    await expect(this.lastNameInput).toHaveValue(lastName);
    await expect(this.emailInput).toHaveValue(email);
  }

  // Scroll to shipping address
  async scrollToShippingAddress() {
    await this.shippingAddressSection.scrollIntoViewIfNeeded();
    await expect(this.addressInput).toBeVisible();
  }

  // Fill shipping address
  async fillShippingAddress(address: string, city: string, postCode: string) {
    await this.addressInput.fill(address);
    await this.cityInput.fill(city);
    await this.page.evaluate(() => window.scrollBy(0, 300));
    await this.postCodeInput.first().fill(postCode);
    await expect(this.postCodeInput.first()).toHaveValue(postCode, { timeout: 5000 });
  }

  // Select country
  async selectCountry(countryValue: string) {
    await this.countrySelect.selectOption(countryValue);
  }

  async verifyShippingAddress(address: string, city: string, postCode: string, countryValue: string) {
    await expect(this.addressInput).toHaveValue(address);
    await expect(this.cityInput).toHaveValue(city);
    await expect(this.postCodeInput).toHaveValue(postCode);
    await expect(this.countrySelect).toHaveValue(countryValue);
  }

  // Verify checkout page loaded
  async verifyCheckoutPageLoaded() {
    await expect(this.personalDetailsHeading).toBeVisible({ timeout: 10000 });
  }

  // Verify checkout URL
  async verifyCheckoutPageUrl() {
    expect(await this.getCurrentUrl()).toContain('checkout/checkout');
  }

  // Verify login link available
  async verifyLoginLinkAvailable() {
    await expect(this.loginPageLink).toBeVisible();
  }

  async clickLoginLink() {
    await this.loginPageLink.dispatchEvent('click');
    await this.page.waitForLoadState('domcontentloaded');
  }

  // Verify page title
  async verifyPageTitle(expectedTitle: string) {
    const title = await this.getPageTitle();
    expect(title).toMatch(expectedTitle);
  }
}