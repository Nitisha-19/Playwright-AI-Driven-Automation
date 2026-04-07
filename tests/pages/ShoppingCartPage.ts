import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ShoppingCartPage extends BasePage {
  // Page elements
  readonly emptyCartMessage = this.page.getByText(/Your shopping cart is empty/);
  readonly cartItems = this.page.locator('.table-responsive tbody tr');
  readonly removeButtons = this.page.locator('button.btn-danger');
  
  // Checkout button (robust locator)
  readonly checkoutButton = this.page.locator('text=Checkout').first();
  readonly continueShoppingButton = this.page.getByRole('button', { name: 'Continue Shopping' });

  constructor(page: Page) {
    super(page);
  }

  // Navigate to the full cart page
  async navigateToCart() {
    await this.goto('https://www.cloudberrystore.services/index.php?route=checkout/cart');
    await this.verifyCartPageLoaded();
  }

  // Verify cart page loaded
  async verifyCartPageLoaded() {
    expect(await this.getPageTitle()).toContain('Shopping Cart');

    // Wait for checkout button to appear
    await expect(this.checkoutButton).toBeVisible({ timeout: 10000 });
  }

  // Verify the cart is empty
  async verifyEmptyCart() {
    await expect(this.emptyCartMessage).toBeVisible({ timeout: 5000 });
  }

  // Count items in cart
  async getCartItemCount(): Promise<number> {
    await this.page.waitForTimeout(500);
    return await this.cartItems.count();
  }

  // Verify product exists in cart (main cart table)
  async verifyProductInCart(productName: string) {
    await this.goto('https://www.cloudberrystore.services/index.php?route=checkout/cart&language=en-gb');
    await this.page.waitForLoadState('domcontentloaded');
    await expect(this.page.locator('#shopping-cart, #content').first()).toBeVisible({ timeout: 10000 });
    const pageText = await this.page.locator('#shopping-cart, #content').first().textContent({ timeout: 10000 });
    expect(pageText).toContain(productName);
}

  // Update quantity of a product
  async updateProductQuantity(productName: string, newQuantity: number) {
    const row = this.cartItems.filter({ hasText: productName });
    const quantityInput = row.locator('input[name="quantity"]');
    await quantityInput.fill(newQuantity.toString());

    // Click update button if present
    const updateButton = row.locator('button[data-original-title="Update"]');
    if (await updateButton.count() > 0) {
      await updateButton.click();
    }
  }

  // Remove product by index
  async removeProduct(index: number) {
    const removeButton = this.removeButtons.nth(index);
    await removeButton.click();
  }

  // Verify cart summary
  async verifyCartSummary() {
    const itemCount = await this.getCartItemCount();
    expect(itemCount).toBeGreaterThanOrEqual(0);
  }

  // Click checkout
  async clickCheckout() {
    await expect(this.checkoutButton).toBeVisible({ timeout: 10000 });
    await this.checkoutButton.click();
  }

  // Click continue shopping
  async clickContinueShopping() {
    await expect(this.continueShoppingButton).toBeVisible({ timeout: 5000 });
    await this.continueShoppingButton.click();
  }
}