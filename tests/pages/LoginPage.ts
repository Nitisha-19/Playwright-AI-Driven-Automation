import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  // Login form elements
  readonly emailInput = this.page.locator('input[name="email"]');
  readonly passwordInput = this.page.locator('input[name="password"]');
  readonly loginButton = this.page.getByRole('button', { name: /Login|Sign In/i });
  
  // Links
  readonly forgotPasswordLink = this.page.getByRole('link', { name: /Forgotten Password|Forgotten|Forgot/i });
  readonly registerLink = this.page.getByRole('link', { name: /Register|Create Account/i });
  readonly loginPageLink = this.page.getByRole('link', { name: /login|sign in/i });

  constructor(page: Page) {
    super(page);
  }

  async navigateToLogin() {
    await this.goto('https://www.cloudberrystore.services/index.php?route=account/login');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async verifyLoginPageLoaded() {
    expect(await this.getPageTitle()).toContain('Account Login');
    await expect(this.emailInput).toBeVisible({ timeout: 10000 });
    await expect(this.passwordInput).toBeVisible({ timeout: 10000 });
    await expect(this.loginButton).toBeVisible();
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async clickForgotPassword() {
    await this.forgotPasswordLink.click();
  }

  async clickRegister() {
    await this.registerLink.click();
  }
}
