import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductDetailsPage extends BasePage {
  // Product information
  readonly productTitle = this.page.getByRole('heading').first();
  readonly availabilityStatus = this.page.getByText(/In Stock/);
  
  // Product images
  readonly mainImage = this.page.locator('img[title]').first();
  
  // Review section
  readonly ratingSection = this.page.locator('div.rating');
  
  // Add to cart
  readonly quantityInput = this.page.locator('input[name="quantity"]');
  readonly addToCartButton = this.page.getByRole('button', { name: 'Add to Cart' });

  constructor(page: Page) {
    super(page);
  }

  async verifyProductDetailsLoaded(productName: string) {
    const title = await this.getPageTitle();
    expect(title).toContain(productName);
  }

  async verifyInStock() {
    await expect(this.availabilityStatus).toBeVisible();
  }

  async verifyProductImagesDisplayed() {
    await expect(this.mainImage).toBeVisible();
  }

  async verifyRatingDisplayed() {
    await expect(this.ratingSection).toBeVisible();
  }

  async setQuantity(quantity: number) {
    await this.quantityInput.clear();
    await this.quantityInput.fill(quantity.toString());
  }

  async clickAddToCart() {
    await this.addToCartButton.dispatchEvent('click');
  }

  async verifyProduct(productName: string) {
    await this.verifyProductDetailsLoaded(productName);
    await this.verifyInStock();
    await this.verifyProductImagesDisplayed();
  }
}
