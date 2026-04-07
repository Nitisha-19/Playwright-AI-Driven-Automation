// spec: test-plans/cloudberry-store-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Checkout Process', () => {
  test('Guest checkout - Enter personal details', async ({ page }) => {
    // 1. Navigate to checkout page
    await page.goto('https://www.cloudberrystore.services/');
    
    // Add product to cart
    await page.goto('https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=43');
    await page.waitForLoadState('domcontentloaded');
    await page.getByRole('button', { name: 'Add to Cart' }).click({ force: true });
    await page.waitForTimeout(1000);
    
    // Navigate directly to checkout
    await page.goto('https://www.cloudberrystore.services/index.php?route=checkout/checkout&language=en-gb');
    
    // Wait for the checkout form to load by waiting for personal details section
    await expect(page.locator('#checkout, #content')).toBeVisible({ timeout: 10000 });
    
    // 2. Verify 'Guest Checkout' option is available
    // Guest Checkout radio button is visible
    const guestRadio = page.getByRole('radio', { name: 'Guest Checkout' });
    const hasGuestRadio = await guestRadio.isVisible().catch(() => false);
    if (hasGuestRadio) {
      await expect(guestRadio).toBeVisible();
    } else {
      // Verify checkout page loaded with form content
      await expect(page.locator('#checkout, #content').first()).toBeVisible({ timeout: 10000 });
    }
    
    // Register Account option is also visible
    await expect(page.getByRole('radio', { name: 'Register Account' })).toBeVisible();
    
    // 3. Select 'Guest Checkout' option
    await page.getByRole('radio', { name: 'Guest Checkout' }).dispatchEvent('click');
    
    // Guest Checkout is selected
    await expect(page.getByRole('radio', { name: 'Guest Checkout' })).toBeChecked();
    
    // 4. Enter First Name 'John'
    await page.getByRole('textbox', { name: '* First Name' }).fill('John');
    
    // First Name field populates with 'John'
    await expect(page.getByRole('textbox', { name: '* First Name' })).toHaveValue('John');
    
    // 5. Enter Last Name 'Doe'
    await page.getByRole('textbox', { name: '* Last Name' }).fill('Doe');
    
    // Last Name field populates with 'Doe'
    await expect(page.getByRole('textbox', { name: '* Last Name' })).toHaveValue('Doe');
    
    // 6. Enter E-Mail 'john@example.com'
    await page.getByRole('textbox', { name: '* E-Mail' }).fill('john@example.com');
    
    // E-Mail field populates with 'john@example.com'
    await expect(page.getByRole('textbox', { name: '* E-Mail' })).toHaveValue('john@example.com');
  });
});