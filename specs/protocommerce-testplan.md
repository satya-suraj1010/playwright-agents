# ProtoCommerce Shop Application Test Plan

## Application Overview

ProtoCommerce is an Angular-based e-commerce shop application that allows users to browse products, add items to cart, modify quantities, and complete purchases. The shop features a product carousel, product categorization, cart management with real-time total calculation, delivery location selection, and order confirmation. This test plan covers functional testing of the entire shopping and checkout workflow.

## Test Scenarios

### 1. Product Browsing and Discovery

**Seed:** `e2e/seed.spec.ts`

#### 1.1. View shop page with product catalog

**File:** `tests/product-browsing/view-shop-catalog.spec.ts`

**Steps:**
  1. -
    - expect: Shop page loads with 'ProtoCommerce' header
    - expect: All 4 products are displayed: iPhone X, Samsung Note 8, Nokia Edge, Blackberry
    - expect: Each product shows name, price ($24.99), description, Add button, and 5-star rating
    - expect: Product carousel with Previous/Next buttons is visible
    - expect: Category filter links (Category 1, 2, 3) are visible on left sidebar
    - expect: Checkout button showing 0 items is visible in header

#### 1.2. Interact with product carousel

**File:** `tests/product-browsing/carousel-navigation.spec.ts`

**Steps:**
  1. -
    - expect: Carousel displays initial slide (Third slide image visible)
    - expect: Clicking Next button advances to First slide
    - expect: Clicking Next again advances to Second slide
    - expect: Clicking Previous button goes back to First slide
    - expect: Carousel navigation does not affect product list
    - expect: All carousel transitions are smooth without errors

#### 1.3. View product details and ratings

**File:** `tests/product-browsing/product-details.spec.ts`

**Steps:**
  1. -
    - expect: iPhone X displays price ₹100,000 and product name
    - expect: Samsung Note 8 displays price ₹85,000 and product name
    - expect: Nokia Edge displays price ₹65,000 and product name
    - expect: Blackberry displays price ₹50,000 and product name
    - expect: All products show 'by Sim cart' as vendor
    - expect: All products display 4 out of 5 star rating
    - expect: Product status shows 'In Stock' for all items

### 2. Shopping Cart Management

**Seed:** `e2e/seed.spec.ts`

#### 2.1. Add single product to cart

**File:** `tests/cart/add-single-product.spec.ts`

**Steps:**
  1. -
    - expect: iPhone X Add button is clickable
    - expect: Checkout indicator updates from 0 to 1
    - expect: Add button becomes active/highlighted
    - expect: Product can be immediately viewed in checkout cart

#### 2.2. Add multiple products to cart

**File:** `tests/cart/add-multiple-products.spec.ts`

**Steps:**
  1. -
    - expect: User can add iPhone X to cart
    - expect: Checkout updates to 1
    - expect: User can add Samsung Note 8 to cart
    - expect: Checkout updates to 2
    - expect: User can add Nokia Edge to cart
    - expect: Checkout updates to 3
    - expect: User can add Blackberry to cart
    - expect: Checkout updates to 4
    - expect: All Add buttons show as active after clicking

#### 2.3. View cart with multiple items

**File:** `tests/cart/view-cart.spec.ts`

**Steps:**
  1. -
    - expect: Cart table displays all 4 products with correct names
    - expect: iPhone X shows quantity 1 and unit price ₹100,000
    - expect: Samsung Note 8 shows quantity 1 and unit price ₹85,000
    - expect: Nokia Edge shows quantity 1 and unit price ₹65,000
    - expect: Blackberry shows quantity 1 and unit price ₹50,000
    - expect: Each product shows 'In Stock' status
    - expect: Total calculation is correct: ₹300,000
    - expect: Continue Shopping and Checkout buttons are visible

#### 2.4. Modify product quantity in cart

**File:** `tests/cart/modify-quantity.spec.ts`

**Steps:**
  1. -
    - expect: Cart displays quantity spinbutton for each product
    - expect: User can change iPhone X quantity from 1 to 2
    - expect: iPhone X total updates from ₹100,000 to ₹200,000
    - expect: Grand total updates from ₹300,000 to ₹400,000
    - expect: Other products maintain their quantities and prices
    - expect: Quantity changes reflect immediately in total calculation

#### 2.5. Remove product from cart

**File:** `tests/cart/remove-product.spec.ts`

**Steps:**
  1. -
    - expect: Each product row displays a Remove button
    - expect: Clicking Remove button on Blackberry removes it from cart
    - expect: Cart no longer displays Blackberry product
    - expect: Total recalculates correctly after removal
    - expect: Remaining products and quantities remain unchanged
    - expect: Can remove multiple products sequentially

#### 2.6. Continue shopping from cart

**File:** `tests/cart/continue-shopping.spec.ts`

**Steps:**
  1. -
    - expect: Continue Shopping button is visible in cart
    - expect: Clicking Continue Shopping returns to shop page
    - expect: Cart items are preserved when returning to shop
    - expect: Can add more products to existing cart
    - expect: Checkout counter reflects total items in cart

### 3. Checkout and Order Completion

**Seed:** `e2e/seed.spec.ts`

#### 3.1. Complete successful purchase with valid data

**File:** `tests/checkout/successful-purchase.spec.ts`

**Steps:**
  1. -
    - expect: At least one product is added to cart
    - expect: Checkout button is clickable
    - expect: Checkout page displays delivery location input field
    - expect: Delivery location field shows placeholder text
    - expect: Terms & Conditions checkbox is unchecked by default
    - expect: Purchase button is visible but clickable
    - expect: User can type location 'India' in delivery field
    - expect: Autocomplete suggestion for 'India' appears
    - expect: User can select 'India' from suggestions
    - expect: User can check Terms & Conditions checkbox
    - expect: Clicking Purchase button completes the order
    - expect: Success message displays: 'Success! Thank you! Your order will be delivered in next few weeks :-)'
    - expect: Close button is available on success modal
    - expect: Cart is reset to 0 items after successful purchase

#### 3.2. Attempt checkout without selecting delivery location

**File:** `tests/checkout/missing-location.spec.ts`

**Steps:**
  1. -
    - expect: Cart has items ready for checkout
    - expect: Navigate to checkout page
    - expect: Delivery location field is empty
    - expect: Terms & Conditions checkbox is checked
    - expect: Attempt to click Purchase button without entering location
    - expect: Verify error message or validation message appears indicating location is required
    - expect: OR Purchase is rejected and order is not processed

#### 3.3. Attempt checkout without accepting terms

**File:** `tests/checkout/missing-terms.spec.ts`

**Steps:**
  1. -
    - expect: Cart has items ready for checkout
    - expect: Navigate to checkout page
    - expect: Enter valid delivery location 'India'
    - expect: Leave Terms & Conditions checkbox unchecked
    - expect: Attempt to click Purchase button
    - expect: Verify Terms & Conditions checkbox must be checked warning/error appears
    - expect: OR Purchase is rejected and order is not processed

#### 3.4. Test autocomplete delivery location suggestions

**File:** `tests/checkout/location-autocomplete.spec.ts`

**Steps:**
  1. -
    - expect: Navigate to checkout page
    - expect: Focus on delivery location field
    - expect: Type 'In' in the location field
    - expect: Autocomplete suggestions dropdown appears
    - expect: Suggestions include 'India' as an option
    - expect: Can click on suggestion to auto-fill field
    - expect: Selected location is populated in the field
    - expect: Autocomplete dropdown closes after selection

#### 3.5. Test cart persistence across checkout process

**File:** `tests/checkout/cart-persistence.spec.ts`

**Steps:**
  1. -
    - expect: Add multiple products to cart
    - expect: Note the quantities and total amount
    - expect: Navigate to checkout
    - expect: Cart displays same products with same quantities
    - expect: Total matches the amount from shop page
    - expect: Go back to shopping (Continue Shopping button)
    - expect: Cart items are preserved
    - expect: Navigate back to checkout
    - expect: Cart still displays same items

### 4. Navigation and Page Structure

**Seed:** `e2e/seed.spec.ts`

#### 4.1. Navigate between pages using header navigation

**File:** `tests/navigation/header-navigation.spec.ts`

**Steps:**
  1. -
    - expect: Shop page is the initial landing page
    - expect: Home link in header is visible and clickable
    - expect: Shop link in header is visible and clickable
    - expect: Clicking Home link navigates to home page
    - expect: Home page displays practice form with fields (Name, Email, Password, Gender, Employment Status, DOB)
    - expect: Clicking Shop link from home page returns to shop
    - expect: Shop page displays product catalog
    - expect: Logo 'ProtoCommerce' is clickable in both pages

#### 4.2. Verify page titles and headers

**File:** `tests/navigation/page-titles.spec.ts`

**Steps:**
  1. -
    - expect: Shop page title is 'ProtoCommerce'
    - expect: Shop page displays 'Shop Name' as main heading
    - expect: Home page title is 'ProtoCommerce'
    - expect: Home page displays 'Protractor Tutorial' as main heading
    - expect: All pages display copyright footer 'Copyright © ProtoCommerce 2018'

#### 4.3. Test category filter links behavior

**File:** `tests/navigation/category-filters.spec.ts`

**Steps:**
  1. -
    - expect: Category filters (Category 1, 2, 3) are visible on shop page left sidebar
    - expect: Clicking Category 1 link navigates to home page
    - expect: Clicking Category 2 link navigates to home page
    - expect: Clicking Category 3 link navigates to home page
    - expect: NOTE: Categories appear to be navigation links rather than filters for this demo application

### 5. UI Elements and Visual Validation

**Seed:** `e2e/seed.spec.ts`

#### 5.1. Verify all interactive elements are properly rendered

**File:** `tests/ui/interactive-elements.spec.ts`

**Steps:**
  1. -
    - expect: All 4 product Add buttons are visible and interactive
    - expect: Carousel Previous and Next buttons are visible and functional
    - expect: Checkout link displays item count in parentheses
    - expect: Continue Shopping button in cart is clearly visible
    - expect: Checkout button in cart is clearly visible
    - expect: Remove buttons for each cart item are visible
    - expect: Quantity spinbuttons for cart items are functional
    - expect: Terms & Conditions checkbox and label are properly aligned

#### 5.2. Verify price calculations accuracy

**File:** `tests/ui/price-calculations.spec.ts`

**Steps:**
  1. -
    - expect: Each product displays correct fixed price of ₹24.99 or higher
    - expect: iPhone X shows unit price ₹100,000
    - expect: Samsung Note 8 shows unit price ₹85,000
    - expect: Nokia Edge shows unit price ₹65,000
    - expect: Blackberry shows unit price ₹50,000
    - expect: Line item total = Unit Price × Quantity
    - expect: Grand Total = Sum of all line item totals
    - expect: Cart total updates immediately when quantity changes

#### 5.3. Verify response messages and confirmations

**File:** `tests/ui/response-messages.spec.ts`

**Steps:**
  1. -
    - expect: Success modal appears with 'Success!' heading
    - expect: Success message displays full text about order delivery
    - expect: Success modal has close button (×)
    - expect: Closing success modal returns to checkout page or shop page
    - expect: No error messages appear on successful purchase

### 6. Edge Cases and Error Handling

**Seed:** `e2e/seed.spec.ts`

#### 6.1. Test adding same product multiple times

**File:** `tests/edge-cases/duplicate-products.spec.ts`

**Steps:**
  1. -
    - expect: Add iPhone X to cart
    - expect: Checkout shows 1 item
    - expect: Click Add button for iPhone X again
    - expect: Verify if cart shows quantity 2 for same product OR adds as separate line item
    - expect: Total calculation is correct based on implementation

#### 6.2. Test extreme quantity values

**File:** `tests/edge-cases/extreme-quantities.spec.ts`

**Steps:**
  1. -
    - expect: Add product to cart
    - expect: Change quantity to 0 - verify behavior (removes or shows error)
    - expect: Change quantity to very large number (999) - verify calculation
    - expect: Change quantity to negative number (-1) - verify validation
    - expect: Quantity changes only accept valid positive integers

#### 6.3. Test empty cart checkout

**File:** `tests/edge-cases/empty-cart-checkout.spec.ts`

**Steps:**
  1. -
    - expect: Remove all items from cart
    - expect: Verify checkout shows 0 items
    - expect: Verify Checkout button behavior with empty cart
    - expect: Either checkout cannot be accessed OR shows appropriate message

#### 6.4. Test special characters in delivery location

**File:** `tests/edge-cases/special-chars-location.spec.ts`

**Steps:**
  1. -
    - expect: Navigate to checkout
    - expect: Attempt to enter location with special characters (!@#$%)
    - expect: Verify if special characters are allowed or rejected
    - expect: Test location with numbers only
    - expect: Test location with mixed case letters

### 7. Performance and Responsiveness

**Seed:** `e2e/seed.spec.ts`

#### 7.1. Verify page load performance

**File:** `tests/performance/page-load.spec.ts`

**Steps:**
  1. -
    - expect: Shop page loads within reasonable time (< 5 seconds)
    - expect: All products and images load completely
    - expect: Carousel images load without broken links
    - expect: Checkout page loads quickly
    - expect: Success message modal appears promptly after purchase

#### 7.2. Test responsiveness of cart updates

**File:** `tests/performance/cart-responsiveness.spec.ts`

**Steps:**
  1. -
    - expect: Adding item to cart updates checkout counter immediately
    - expect: Quantity changes update total calculation instantly
    - expect: Removing item updates all totals without delay
    - expect: No lag or loading indicators during these operations
