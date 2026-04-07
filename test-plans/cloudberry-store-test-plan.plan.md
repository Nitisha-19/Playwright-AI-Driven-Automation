# Cloudberry Store Test Plan

## Application Overview

Cloudberry Store is an OpenCart-based e-commerce platform offering various tech products including desktops, laptops, components, tablets, software, phones, cameras, and MP3 players. Users can browse products by category, search, add items to cart, manage wishlists, and complete purchases through a multi-step checkout process. The store supports user registration, guest checkout, and various product categories with detailed product information including images, descriptions, specifications, and customer reviews.

## Test Scenarios

### 1. Homepage & Navigation

**Seed:** `tests/seed.spec.ts`

#### 1.1. Verify homepage loads with featured products

**File:** `tests/homepage/homepage-loads.spec.ts`

**Steps:**
  1. Navigate to https://www.cloudberrystore.services/
    - expect: Homepage loads successfully
    - expect: Featured products section is displayed
    - expect: Multiple product cards are visible with product names and prices
    - expect: Page title shows 'Your store of fun'
  2. Verify header elements are present
    - expect: Company logo is displayed
    - expect: Search bar is visible
    - expect: Shopping cart icon shows '0 item(s) - $0.00'
    - expect: Wishlist link shows 0 items
  3. Verify main navigation menu displays all categories
    - expect: Desktops category link is displayed
    - expect: Laptops & Notebooks category link is displayed
    - expect: Components category link is displayed
    - expect: Tablets category link is displayed
    - expect: Software category link is displayed
    - expect: Phones & PDAs category link is displayed
    - expect: Cameras category link is displayed
    - expect: MP3 Players category link is displayed

#### 1.2. Test top navigation currency selector

**File:** `tests/homepage/currency-selector.spec.ts`

**Steps:**
  1. Navigate to homepage
    - expect: Homepage loads successfully
  2. Verify currency selector dropdown displays
    - expect: Currency dropdown is visible in top navigation
    - expect: Current currency is displayed
  3. Click on currency selector
    - expect: Currency options are displayed

#### 1.3. Test contact information display

**File:** `tests/homepage/contact-info.spec.ts`

**Steps:**
  1. Navigate to homepage
    - expect: Homepage loads successfully
  2. Verify contact phone number is displayed in header
    - expect: Phone number '123456789' is visible in top navigation
    - expect: Contact link is accessible

### 2. Product Browsing & Search

**Seed:** `tests/seed.spec.ts`

#### 2.1. Search for product by name

**File:** `tests/search/search-product-name.spec.ts`

**Steps:**
  1. Navigate to homepage
    - expect: Homepage loads successfully
  2. Click on search input field
    - expect: Search field is focused and ready for input
  3. Type 'iPhone' in search field and press Enter
    - expect: Page redirects to search results page
    - expect: URL contains 'search=iPhone'
    - expect: Search results display matching products
    - expect: Product list displays products containing 'iPhone' in name

#### 2.2. Browse products by category - Desktops

**File:** `tests/categories/browse-desktops.spec.ts`

**Steps:**
  1. Navigate to homepage
    - expect: Homepage loads successfully
  2. Click on 'Desktops' category link in main navigation
    - expect: Desktops category page loads
    - expect: Page title shows 'Desktops'
    - expect: Product list displays available desktop products
  3. Verify desktop products display with price and basic information
    - expect: Each product shows name, price, and product image
    - expect: Add to Cart buttons are available for each product

#### 2.3. Browse products by category - Laptops & Notebooks

**File:** `tests/categories/browse-laptops.spec.ts`

**Steps:**
  1. Navigate to homepage
    - expect: Homepage loads successfully
  2. Click on 'Laptops & Notebooks' category link
    - expect: Laptops category page loads
    - expect: Page title shows 'Laptops & Notebooks'
    - expect: Product list displays available laptop products
  3. Verify laptop products are displayed correctly
    - expect: Products show names, prices, and images
    - expect: Add to Cart buttons are available

#### 2.4. Search with no results

**File:** `tests/search/search-no-results.spec.ts`

**Steps:**
  1. Navigate to homepage
    - expect: Homepage loads successfully
  2. Search for non-existent product like 'xyz123'
    - expect: Search results page loads
    - expect: No products are displayed or empty state message is shown

### 3. Product Details & Reviews

**Seed:** `tests/seed.spec.ts`

#### 3.1. View product details page

**File:** `tests/product-details/view-product-details.spec.ts`

**Steps:**
  1. Navigate to homepage
    - expect: Homepage loads successfully
  2. Click on a featured product (MacBook)
    - expect: Product details page loads
    - expect: Page title shows product name (MacBook)
  3. Verify product information is displayed
    - expect: Product title is displayed prominently
    - expect: Product price is shown ($602.00)
    - expect: Availability status shows 'In Stock'
    - expect: Product code is visible (Product 16)
  4. Verify brand information is displayed
    - expect: Brand name 'Apple' is shown as clickable link
    - expect: Reward Points are displayed (600)

#### 3.2. View product images and thumbnails

**File:** `tests/product-details/product-images.spec.ts`

**Steps:**
  1. Navigate to a product detail page
    - expect: Product details page loads
  2. Verify main product image is displayed
    - expect: Large product image is visible
    - expect: Image is properly scaled and centered
  3. Verify product thumbnail images are displayed
    - expect: Multiple thumbnail images are shown below main image
    - expect: Thumbnails are clickable
  4. Click on different product thumbnails
    - expect: Main image updates to show selected thumbnail image

#### 3.3. View product specifications and description

**File:** `tests/product-details/product-specs.spec.ts`

**Steps:**
  1. Navigate to a product detail page
    - expect: Product details page loads
  2. Verify Description tab is selected by default
    - expect: Description tab shows as active
    - expect: Product description text is displayed
  3. Click on Specification tab
    - expect: Specification tab becomes active
    - expect: Product specifications are displayed
  4. Click on Reviews tab
    - expect: Reviews tab becomes active
    - expect: Review count is displayed
    - expect: Write a review option is available

#### 3.4. View product rating and reviews

**File:** `tests/product-details/product-reviews.spec.ts`

**Steps:**
  1. Navigate to a product detail page
    - expect: Product details page loads
  2. Verify product rating section is displayed
    - expect: Star rating is visible
    - expect: Review count is shown (e.g., '0 reviews')
    - expect: 'Write a review' link is available
  3. Click on 'Write a review' link
    - expect: Review submission interface opens or page scrolls to review form

### 4. Shopping Cart Operations

**Seed:** `tests/seed.spec.ts`

#### 4.1. Add single product to cart

**File:** `tests/cart/add-single-product.spec.ts`

**Steps:**
  1. Navigate to a product detail page (MacBook)
    - expect: Product details page loads
  2. Verify quantity field shows default value of 1
    - expect: Quantity input field displays '1'
  3. Click 'Add to Cart' button
    - expect: Product is added to cart successfully
    - expect: Cart counter in header updates to '1 item(s) - $602.00'
    - expect: Additional visual confirmation appears (e.g., notification or modal)
  4. Navigate to shopping cart page
    - expect: Shopping cart page loads
    - expect: Added product (MacBook) appears in cart with quantity 1 and price $602.00

#### 4.2. Add multiple products to cart

**File:** `tests/cart/add-multiple-products.spec.ts`

**Steps:**
  1. Navigate to homepage
    - expect: Homepage loads successfully with cart showing 0 items
  2. Add first product (MacBook) to cart
    - expect: Cart updates to 1 item(s)
  3. Navigate to another product (iPhone)
    - expect: Product details page for iPhone loads
  4. Add iPhone to cart
    - expect: Cart counter updates showing multiple items
  5. Navigate to shopping cart
    - expect: Shopping cart displays both products
    - expect: Cart totals reflect both products

#### 4.3. Modify quantity in cart

**File:** `tests/cart/modify-quantity.spec.ts`

**Steps:**
  1. Navigate to shopping cart page with products
    - expect: Shopping cart displays added products
  2. Verify quantity field is editable for cart items
    - expect: Quantity input field is visible and interactive
  3. Modify quantity from 1 to 2
    - expect: Quantity field updates to 2
    - expect: Cart total updates accordingly

#### 4.4. View shopping cart summary

**File:** `tests/cart/view-cart-summary.spec.ts`

**Steps:**
  1. Navigate to shopping cart page with items
    - expect: Shopping cart page loads
    - expect: Cart page title shows 'Shopping Cart'
    - expect: Breadcrumb navigation shows Cart
  2. Verify cart displays product information
    - expect: Product images are displayed (or placeholders)
    - expect: Product names are shown
    - expect: Product prices are displayed
    - expect: Quantities are shown
  3. Verify cart displays totals
    - expect: Subtotal is calculated and displayed
    - expect: Shipping cost is displayed or indicated
    - expect: Tax amount is shown
    - expect: Grand total is prominently displayed

#### 4.5. Remove product from cart

**File:** `tests/cart/remove-product.spec.ts`

**Steps:**
  1. Navigate to shopping cart with items
    - expect: Shopping cart displays multiple items
  2. Locate and click remove button for first item
    - expect: Product is removed from cart
    - expect: Cart updates and reflects new quantity
    - expect: Totals are recalculated
  3. Verify cart counter in header updates
    - expect: Header cart display shows updated item count

### 5. Checkout Process

**Seed:** `tests/seed.spec.ts`

#### 5.1. Proceed to checkout with items in cart

**File:** `tests/checkout/proceed-to-checkout.spec.ts`

**Steps:**
  1. Add product to cart and navigate to shopping cart
    - expect: Shopping cart page displays product
  2. Click on 'Checkout' button/link
    - expect: Checkout page loads
    - expect: Page title shows 'Checkout'
    - expect: Checkout form is displayed

#### 5.2. Guest checkout - Enter personal details

**File:** `tests/checkout/guest-checkout-details.spec.ts`

**Steps:**
  1. Navigate to checkout page
    - expect: Checkout form loads with 'Your Personal Details' section
  2. Verify 'Guest Checkout' option is available
    - expect: Guest Checkout radio button is visible
    - expect: Register Account option is also visible
  3. Select 'Guest Checkout' option
    - expect: Guest Checkout is selected
  4. Enter First Name 'John'
    - expect: First Name field populates with 'John'
  5. Enter Last Name 'Doe'
    - expect: Last Name field populates with 'Doe'
  6. Enter E-Mail 'john@example.com'
    - expect: E-Mail field populates with 'john@example.com'

#### 5.3. Guest checkout - Enter shipping address

**File:** `tests/checkout/guest-checkout-address.spec.ts`

**Steps:**
  1. Navigate to checkout page and fill personal details
    - expect: Personal details section is complete
  2. Scroll to 'Shipping Address' section
    - expect: Shipping Address section is visible with address form fields
  3. Enter Address 1 '123 Main Street'
    - expect: Address 1 field populates
  4. Enter City 'New York'
    - expect: City field populates
  5. Enter Post Code '10001'
    - expect: Post Code field populates
  6. Select Country from dropdown 'United States'
    - expect: Country dropdown opens
    - expect: United States is selectable
    - expect: United States is selected

#### 5.4. Registered user checkout - Login during checkout

**File:** `tests/checkout/registered-user-checkout.spec.ts`

**Steps:**
  1. Add product to cart and proceed to checkout
    - expect: Checkout page loads
  2. Verify login link is available on checkout page
    - expect: 'login page' link is displayed with option to login
  3. Click on 'login page' link
    - expect: Redirects to login page
    - expect: Redirect parameter points back to checkout

#### 5.5. Register account during checkout

**File:** `tests/checkout/register-during-checkout.spec.ts`

**Steps:**
  1. Navigate to checkout page
    - expect: Checkout page loads
  2. Verify 'Register Account' option is selected by default
    - expect: Register Account radio button is selected
  3. Enter personal details and shipping address
    - expect: All required fields are populated

### 6. User Account Management

**Seed:** `tests/seed.spec.ts`

#### 6.1. Navigate to account login page

**File:** `tests/account/navigate-to-login.spec.ts`

**Steps:**
  1. Navigate to homepage
    - expect: Homepage loads successfully
  2. Click on 'My Account' dropdown in header
    - expect: My Account menu opens
  3. Verify login option is available
    - expect: Login option is visible in dropdown or account submenu

#### 6.2. Account login page displays form

**File:** `tests/account/login-page-form.spec.ts`

**Steps:**
  1. Navigate to login page directly
    - expect: Login page loads
    - expect: Page title shows 'Account Login'
  2. Verify login form elements
    - expect: Email/Username input field is displayed
    - expect: Password input field is displayed
    - expect: Login button is visible
    - expect: Register link is available

#### 6.3. Account registration page displays form

**File:** `tests/account/register-page-form.spec.ts`

**Steps:**
  1. Navigate to registration page
    - expect: Registration page loads
    - expect: Page title shows 'Register Account'
  2. Verify registration form personal details section
    - expect: First Name field is visible
    - expect: Last Name field is visible
    - expect: Email field is visible
    - expect: Password field is visible
    - expect: Confirm Password field is visible

#### 6.4. View wishlist

**File:** `tests/account/view-wishlist.spec.ts`

**Steps:**
  1. Navigate to homepage
    - expect: Homepage loads successfully
  2. Click on 'Wish List' link in header showing '(0)'
    - expect: Wishlist page loads
    - expect: Page displays empty wishlist message or list (currently 0 items)

#### 6.5. View my account page

**File:** `tests/account/view-my-account.spec.ts`

**Steps:**
  1. Navigate to My Account page
    - expect: My Account page loads
  2. Verify account management options are available
    - expect: Account information section is displayed
    - expect: Navigation options like Edit Account, Change Password are available

### 7. Contact & Information Pages

**Seed:** `tests/seed.spec.ts`

#### 7.1. Navigate to Contact Us page

**File:** `tests/info/contact-us-page.spec.ts`

**Steps:**
  1. Navigate to homepage
    - expect: Homepage loads successfully
  2. Click on phone number '123456789' in header
    - expect: Contact Us page loads or contact modal opens
    - expect: Page title shows 'Contact Us'

#### 7.2. Contact form displays correctly

**File:** `tests/info/contact-form.spec.ts`

**Steps:**
  1. Navigate to Contact Us page
    - expect: Contact Us page loads
  2. Verify contact form elements
    - expect: Name input field is displayed
    - expect: Email input field is displayed
    - expect: Message textarea is displayed
    - expect: Send button is available

#### 7.3. View Terms & Conditions

**File:** `tests/info/terms-conditions.spec.ts`

**Steps:**
  1. Navigate to homepage
    - expect: Homepage loads successfully
  2. Scroll to footer
    - expect: Footer section is visible
  3. Click on 'Terms & Conditions' link in footer
    - expect: Terms & Conditions page loads
    - expect: Page displays terms content

#### 7.4. View Privacy Policy

**File:** `tests/info/privacy-policy.spec.ts`

**Steps:**
  1. Navigate to footer section on homepage
    - expect: Footer is visible
  2. Click on 'Privacy Policy' link
    - expect: Privacy Policy page loads
    - expect: Page displays privacy policy content

#### 7.5. View About Us

**File:** `tests/info/about-us.spec.ts`

**Steps:**
  1. Navigate to footer
    - expect: Footer is visible
  2. Click on 'About Us' link
    - expect: About Us page loads
    - expect: Page displays company information

#### 7.6. View Delivery Information

**File:** `tests/info/delivery-info.spec.ts`

**Steps:**
  1. Navigate to footer
    - expect: Footer is visible
  2. Click on 'Delivery Information' link
    - expect: Delivery Information page loads
    - expect: Page displays shipping and delivery details

### 8. Edge Cases & Error Handling

**Seed:** `tests/seed.spec.ts`

#### 8.1. Attempt checkout without items in cart

**File:** `tests/edge-cases/checkout-empty-cart.spec.ts`

**Steps:**
  1. Navigate directly to checkout page with empty cart
    - expect: User is shown empty cart message or redirected to cart page
    - expect: Checkout cannot proceed with no items

#### 8.2. Form validation - Missing required fields

**File:** `tests/edge-cases/form-validation-required.spec.ts`

**Steps:**
  1. Navigate to checkout page with items
    - expect: Checkout form loads
  2. Leave First Name field empty and attempt to submit form
    - expect: Form validation error is displayed
    - expect: Error message indicates First Name is required
    - expect: Form does not submit

#### 8.3. Search with special characters

**File:** `tests/edge-cases/search-special-chars.spec.ts`

**Steps:**
  1. Navigate to homepage
    - expect: Homepage loads
  2. Search for '@#$%' in search field
    - expect: Search executes without error or displays appropriate message
    - expect: Page remains stable

#### 8.4. Verify quantity field accepts only valid inputs

**File:** `tests/edge-cases/quantity-validation.spec.ts`

**Steps:**
  1. Navigate to product detail page
    - expect: Product page loads
  2. Try entering negative number in quantity field
    - expect: Field either rejects negative input or validates on submit
  3. Try entering zero or text characters
    - expect: Field handles invalid input appropriately

#### 8.5. Verify price display with and without tax

**File:** `tests/edge-cases/price-tax-display.spec.ts`

**Steps:**
  1. Navigate to product detail page showing price
    - expect: Product price is displayed
    - expect: 'Ex Tax' amount is also shown
    - expect: Both inclusive and exclusive tax prices are visible

### 9. Category & Product Filtering

**Seed:** `tests/seed.spec.ts`

#### 9.1. Browse Components category

**File:** `tests/categories/browse-components.spec.ts`

**Steps:**
  1. Navigate to homepage
    - expect: Homepage loads successfully
  2. Click on 'Components' category
    - expect: Components category page loads
    - expect: Product list displays component products

#### 9.2. Browse Tablets category

**File:** `tests/categories/browse-tablets.spec.ts`

**Steps:**
  1. Navigate to homepage
    - expect: Homepage loads successfully
  2. Click on 'Tablets' category
    - expect: Tablets category page loads
    - expect: Product list displays tablet products

#### 9.3. Browse Software category

**File:** `tests/categories/browse-software.spec.ts`

**Steps:**
  1. Navigate to homepage
    - expect: Homepage loads successfully
  2. Click on 'Software' category
    - expect: Software category page loads
    - expect: Product list displays software products

#### 9.4. Browse Phones & PDAs category

**File:** `tests/categories/browse-phones.spec.ts`

**Steps:**
  1. Navigate to homepage
    - expect: Homepage loads successfully
  2. Click on 'Phones & PDAs' category
    - expect: Phones & PDAs category page loads
    - expect: Product list displays phone products

#### 9.5. Browse Cameras category

**File:** `tests/categories/browse-cameras.spec.ts`

**Steps:**
  1. Navigate to homepage
    - expect: Homepage loads successfully
  2. Click on 'Cameras' category
    - expect: Cameras category page loads
    - expect: Product list displays camera products

#### 9.6. Browse MP3 Players category

**File:** `tests/categories/browse-mp3-players.spec.ts`

**Steps:**
  1. Navigate to homepage
    - expect: Homepage loads successfully
  2. Click on 'MP3 Players' category
    - expect: MP3 Players category page loads
    - expect: Product list displays MP3 player products

### 10. UI/UX & Branding

**Seed:** `tests/seed.spec.ts`

#### 10.1. Verify page responsiveness - Header elements

**File:** `tests/ui/header-elements.spec.ts`

**Steps:**
  1. Navigate to homepage
    - expect: Homepage loads successfully
  2. Verify all header elements are aligned properly
    - expect: Company logo is present and clickable
    - expect: Search bar is functional and properly positioned
    - expect: Cart counter is visible and accessible
    - expect: Top navigation links are properly spaced and aligned

#### 10.2. Verify footer links are functional

**File:** `tests/ui/footer-links.spec.ts`

**Steps:**
  1. Navigate to any page and scroll to footer
    - expect: Footer is visible at bottom of page
  2. Verify each footer section header
    - expect: Information section header is visible
    - expect: Customer Service section header is visible
    - expect: Extras section header is visible
    - expect: My Account section header is visible
  3. Click on each footer link and verify navigation
    - expect: Each link navigates to correct page
    - expect: No broken links exist
    - expect: Pages load successfully

#### 10.3. Verify breadcrumb navigation

**File:** `tests/ui/breadcrumb-navigation.spec.ts`

**Steps:**
  1. Navigate to product detail page
    - expect: Product page loads
  2. Verify breadcrumb navigation is displayed
    - expect: Breadcrumb trail shows navigation path
    - expect: Home link is clickable in breadcrumb
    - expect: Current page is highlighted in breadcrumb

#### 10.4. Verify product image display quality

**File:** `tests/ui/product-image-quality.spec.ts`

**Steps:**
  1. Navigate to product detail page with images
    - expect: Product images load successfully
    - expect: Images are properly sized and centered
    - expect: No broken image icons are displayed
