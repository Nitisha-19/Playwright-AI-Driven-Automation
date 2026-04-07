# Page Object Model (POM) Guide

## Overview

This guide demonstrates how to use the Page Object Model (POM) pattern for Playwright tests in the Cloudberry Store project. POM is a design pattern that creates an abstraction layer for web page elements and actions, making tests more maintainable and reusable.

## Structure

```
tests/
├── pages/
│   ├── BasePage.ts           # Base class with common functionality
│   ├── HomePage.ts           # Home page POM
│   ├── ProductDetailsPage.ts # Product details page POM
│   ├── ShoppingCartPage.ts   # Shopping cart page POM
│   ├── CheckoutPage.ts       # Checkout process POM
│   └── LoginPage.ts          # Login page POM
├── checkout/
│   ├── checkout-pom.spec.ts  # Checkout tests using POM
│   └── [other test files]
└── [other test directories]
```

## Page Object Model Classes

### 1. BasePage
Contains common functionality shared across all pages:
- Browser navigation
- URL management
- Page title verification
- Timeout handling

**Usage:**
```typescript
import { BasePage } from '../pages/BasePage';

export class CustomPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }
  
  async navigateToPage() {
    await this.goto('https://example.com');
  }
}
```

### 2. HomePage
Handles homepage interactions:
- Navigation menu
- Category links
- Currency selector
- Product search
- Cart icon

**Usage:**
```typescript
const homePage = new HomePage(page);
await homePage.navigateToHome();
await homePage.verifyHomePageLoaded();
await homePage.navigateToCategory('Laptops & Notebooks');
```

### 3. ProductDetailsPage
Handles product page interactions:
- Product information (price, availability, code)
- Product images and thumbnails
- Tabs (Description, Specification, Reviews)
- Rating and reviews
- Add to cart/wishlist

**Usage:**
```typescript
const productPage = new ProductDetailsPage(page);
await productPage.verifyProductDetailsLoaded('MacBook');
await productPage.setQuantity(2);
await productPage.clickAddToCart();
```

### 4. ShoppingCartPage
Handles shopping cart interactions:
- View cart items
- Modify quantities
- Remove items
- View totals and summary
- Checkout initiation

**Usage:**
```typescript
const cartPage = new ShoppingCartPage(page);
await cartPage.navigateToCart();
await cartPage.updateProductQuantity('MacBook', 2);
await cartPage.verifyCartSummary();
await cartPage.clickCheckout();
```

### 5. CheckoutPage
Handles checkout flow:
- Guest vs. registered checkout selection
- Personal details entry
- Shipping address entry
- Country selection
- Login during checkout

**Usage:**
```typescript
const checkoutPage = new CheckoutPage(page);
await checkoutPage.navigateToCheckout();
await checkoutPage.selectGuestCheckout();
await checkoutPage.fillPersonalDetails('John', 'Doe', 'john@example.com');
await checkoutPage.scrollToShippingAddress();
await checkoutPage.fillShippingAddress('123 Main St', 'New York', '10001');
```

### 6. LoginPage
Handles account login:
- Login form entry
- Form validation
- Error handling
- Navigation to register/forgot password

**Usage:**
```typescript
const loginPage = new LoginPage(page);
await loginPage.navigateToLogin();
await loginPage.verifyLoginPageLoaded();
await loginPage.login('user@example.com', 'password123');
```

## Test Examples

### Example 1: Simple Checkout Test using POM
```typescript
import { test } from '@playwright/test';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Checkout - POM', () => {
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    checkoutPage = new CheckoutPage(page);
  });

  test('Guest checkout flow', async ({ page }) => {
    // Add product to cart
    await checkoutPage.addProductToCart('MacBook');
    
    // Navigate to checkout
    await checkoutPage.navigateToCheckout();
    await checkoutPage.verifyCheckoutPageLoaded();
    
    // Select guest checkout and fill details
    await checkoutPage.selectGuestCheckout();
    await checkoutPage.fillPersonalDetails('John', 'Doe', 'john@example.com');
    
    // Fill shipping address
    await checkoutPage.scrollToShippingAddress();
    await checkoutPage.fillShippingAddress('123 Main St', 'New York', '10001');
    await checkoutPage.selectCountry('223'); // United States
    
    // Verify form populated
    await checkoutPage.verifyPersonalDetails('John', 'Doe', 'john@example.com');
    await checkoutPage.verifyShippingAddress('123 Main St', 'New York', '10001', '223');
  });
});
```

### Example 2: Complete Product Purchase Flow
```typescript
import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import { ShoppingCartPage } from '../pages/ShoppingCartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Complete Purchase - POM', () => {
  test('End-to-end purchase', async ({ page }) => {
    // Home page
    const homePage = new HomePage(page);
    await homePage.navigateToHome();
    await homePage.verifyHomePageLoaded();
    
    // Product details
    const productPage = new ProductDetailsPage(page);
    await homePage.clickProduct('MacBook');
    await productPage.verifyProductDetailsLoaded('MacBook');
    await productPage.setQuantity(1);
    await productPage.clickAddToCart();
    
    // Shopping cart
    const cartPage = new ShoppingCartPage(page);
    await cartPage.navigateToCart();
    await cartPage.verifyProductInCart('MacBook');
    await cartPage.verifyCartSummary();
    
    // Checkout
    const checkoutPage = new CheckoutPage(page);
    await cartPage.clickCheckout();
    await checkoutPage.verifyCheckoutPageLoaded();
    await checkoutPage.selectGuestCheckout();
    await checkoutPage.fillPersonalDetails('Jane', 'Smith', 'jane@example.com');
    await checkoutPage.scrollToShippingAddress();
    await checkoutPage.fillShippingAddress('456 Oak Ave', 'Los Angeles', '90001');
  });
});
```

## Benefits of POM Pattern

1. **Maintainability**: Locators are centralized in page classes, not scattered throughout tests
2. **Reusability**: Common actions are methods that can be reused across multiple tests
3. **Readability**: Tests read like user stories rather than technical automation
4. **Scalability**: Adding new tests becomes easier with existing page objects
5. **Debugging**: Problems are easier to locate and fix
6. **Refactoring**: Changing selectors requires updates in only one place

## Best Practices

1. **One page object per page**: Each logical page/section should have its own class
2. **Descriptive method names**: Methods should describe what action they perform
3. **Return page objects**: Methods should return `this` for method chaining when applicable
4. **No test logic in page objects**: Page objects should only contain element locators and basic interactions
5. **Use data-driven selectors**: Use stable selectors like role, label, or test IDs rather than CSS class selectors
6. **Document page objects**: Add comments explaining complex interactions

## Running Tests with POM

```bash
# Run all tests
npx playwright test

# Run tests in headed mode (view browser)
npx playwright test --headed

# Run specific test file with POM
npx playwright test tests/checkout/checkout-pom.spec.ts

# Run with specific browser
npx playwright test --project=chromium

# Debug mode
npx playwright test --debug
```

## Migration Guide

### Before (Without POM):
```typescript
test('Checkout', async ({ page }) => {
  await page.goto('https://www.cloudberrystore.services/');
  await page.getByRole('link', { name: 'MacBook' }).first().click();
  await page.getByRole('button', { name: 'Add to Cart' }).click();
  await page.goto('https://www.cloudberrystore.services/index.php?route=checkout/checkout');
  await page.getByRole('textbox', { name: '* First Name' }).fill('John');
  // ... more inline actions
});
```

### After (With POM):
```typescript
test('Checkout', async ({ page }) => {
  const checkoutPage = new CheckoutPage(page);
  await checkoutPage.addProductToCart('MacBook');
  await checkoutPage.navigateToCheckout();
  await checkoutPage.selectGuestCheckout();
  await checkoutPage.fillPersonalDetails('John', 'Doe', 'john@example.com');
});
```

## Extending with Custom Page Objects

Create new page objects for additional pages as needed:

```typescript
// Example: AddressBook PageObject
import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AddressBookPage extends BasePage {
  readonly addAddressButton = this.page.getByRole('button', { name: 'Add Address' });
  readonly addressList = this.page.locator('div.address');
  
  constructor(page: Page) {
    super(page);
  }
  
  async navigateToAddressBook() {
    await this.goto('https://www.cloudberrystore.services/index.php?route=account/address');
  }
  
  async clickAddAddress() {
    await this.addAddressButton.click();
  }
  
  async getAddressCount(): Promise<number> {
    return await this.addressList.count();
  }
}
```

This POM structure makes the test suite more maintainable, scalable, and easier to understand!
