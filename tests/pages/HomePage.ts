import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  // Header elements
  readonly logo = this.page.getByRole('link', { name: 'Your Store' });
  readonly searchBox = this.page.getByRole('textbox', { name: 'Search' });
  readonly cartIcon = this.page.getByRole('button', { name: /item\(s\)/ });
  readonly wishlistLink = this.page.locator('#wishlist-total');

  // Navigation links
  readonly desktopsLink = this.page.getByRole('link', { name: 'Desktops' });
  readonly laptopsLink = this.page.getByRole('link', { name: 'Laptops & Notebooks' });
  readonly componentsLink = this.page.getByRole('link', { name: 'Components' });
  readonly tabletsLink = this.page.getByRole('link', { name: 'Tablets' });
  readonly softwareLink = this.page.getByRole('link', { name: 'Software' });
  readonly phonesLink = this.page.getByRole('link', { name: 'Phones & PDAs' });
  readonly camerasLink = this.page.getByRole('link', { name: 'Cameras' });
  readonly mp3Link = this.page.getByRole('link', { name: 'MP3 Players' });

  // Featured section
  readonly featuredHeading = this.page.getByRole('heading', { name: 'Featured' });
  readonly currencySelector = this.page.locator('a.dropdown-toggle:has-text("Currency")');

  constructor(page: Page) {
    super(page);
  }

  async navigateToHome() {
    await this.goto('https://www.cloudberrystore.services/');
  }

  async verifyHomePageLoaded() {
    expect(await this.getPageTitle()).toMatch('Your store of fun');
    await expect(this.logo).toBeVisible({ timeout: 10000 });
    await expect(this.searchBox).toBeVisible({ timeout: 10000 });
  }

  // ----------------------------
  // Search functionality
  // ----------------------------
  async searchProduct(productName: string) {
    await this.searchBox.fill(productName);
    await this.searchBox.press('Enter');
    await this.page.waitForLoadState('domcontentloaded');

    const productThumbs = this.page.locator('.product-thumb');
    await expect(productThumbs.first()).toBeVisible({ timeout: 10000 });
  }

  async clickProduct(productName: string) {
    const productIds: Record<string, number> = { 'MacBook': 43, 'iPhone': 40 };
    const productId = productIds[productName];
    if (productId) {
      await this.page.goto(`https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=${productId}`);
    } else {
      await this.page.getByRole('link', { name: productName }).first().click();
    }
    await this.page.waitForLoadState('domcontentloaded');
  }

  // ----------------------------
  // Category navigation
  // ----------------------------
  async navigateToCategory(categoryName: string) {
    const categoryMap: { [key: string]: any } = {
      'Desktops': this.desktopsLink,
      'Laptops & Notebooks': this.laptopsLink,
      'Components': this.componentsLink,
      'Tablets': this.tabletsLink,
      'Software': this.softwareLink,
      'Phones & PDAs': this.phonesLink,
      'Cameras': this.camerasLink,
      'MP3 Players': this.mp3Link
    };
    const link = categoryMap[categoryName];
    if (link) {
      await link.scrollIntoViewIfNeeded();
      await link.dispatchEvent('click');
      await this.page.waitForLoadState('domcontentloaded');
    }
  }

  async verifyAllCategoriesVisible() {
    for (const link of [
      this.desktopsLink, this.laptopsLink, this.componentsLink,
      this.tabletsLink, this.softwareLink, this.phonesLink,
      this.camerasLink, this.mp3Link
    ]) {
      await expect(link).toBeVisible({ timeout: 5000 });
    }
  }

  // ----------------------------
  // Currency selector
  // ----------------------------
  async clickCurrencySelector() {
    await expect(this.currencySelector).toBeVisible({ timeout: 10000 });
    await this.currencySelector.dispatchEvent('click');

    const currencyOptions = this.page.locator('.dropdown-menu li');
    await expect(currencyOptions.first()).toBeVisible({ timeout: 10000 });
  }

  // ----------------------------
  // Cart and featured verification
  // ----------------------------
  async verifyCartCounter(expectedText: string) {
    await expect(this.cartIcon).toContainText(expectedText, { timeout: 5000 });
  }

  async verifyFeaturedProductsVisible() {
    await expect(this.featuredHeading).toBeVisible({ timeout: 5000 });
  }

  // ----------------------------
  // Contact info
  // ----------------------------
  async verifyContactInfoVisible(info: string) {
    const contact = this.page.locator(`text=${info}`);
    await expect(contact).toBeVisible({ timeout: 5000 });
  }
}