// spec: specs/protocommerce-testplan.md
// seed: e2e/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('UI Elements and Visual Validation', () => {
  test('Verify all interactive elements are properly rendered', async ({ page }) => {
    // 1. Navigate to shop page to test interactive elements
    await page.goto('https://rahulshettyacademy.com/angularpractice/shop');

    // 2. Verify all 4 product Add buttons are visible and interactive
    const addButtons = page.locator('button:has-text("Add ")');
    await expect(addButtons).toHaveCount(4);
    for (let i = 0; i < 4; i++) {
      await expect(addButtons.nth(i)).toBeVisible();
    }

    // 3. Verify Carousel Previous and Next buttons are visible and functional
    await expect(page.getByRole('button', { name: 'Previous' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Next' })).toBeVisible();

    // 4. Click Next button to verify carousel functionality
    await page.getByRole('button', { name: 'Next' }).click();
    await expect(page.getByRole('button', { name: 'Previous' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Next' })).toBeVisible();

    // 5. Add products to cart - Add iPhone X
    await page.locator('app-card').filter({ hasText: 'iphone X $24.99 Lorem ipsum' }).getByRole('button').click();

    // Add Samsung Note 8
    await page.locator('app-card').filter({ hasText: 'Samsung Note 8 $24.99 Lorem' }).getByRole('button').click();

    // Add Nokia Edge
    await page.locator('app-card').filter({ hasText: 'Nokia Edge $24.99 Lorem ipsum' }).getByRole('button').click();

    // Add Blackberry
    await page.locator('app-card').filter({ hasText: 'Blackberry $24.99 Lorem ipsum' }).getByRole('button').click();

    // 6. Verify Checkout link displays item count in parentheses
    const checkoutLink = page.locator('text=/Checkout \\( \\d+ \\)/');
    await expect(checkoutLink).toBeVisible();

    // 7. Click Checkout link to navigate to cart page
    await page.getByText(/Checkout \( \d+ \)/).click();

    // 8. Verify Continue Shopping button in cart is clearly visible
    await expect(page.getByRole('button', { name: 'Continue Shopping' })).toBeVisible();

    // 9. Verify Checkout button in cart is clearly visible
    await expect(page.getByRole('button', { name: 'Checkout' })).toBeVisible();

    // 10. Verify Remove buttons for each cart item are visible
    const removeButtons = page.getByRole('button', { name: 'Remove' });
    const removeCount = await removeButtons.count();
    expect(removeCount).toBeGreaterThan(0);
    for (let i = 0; i < removeCount; i++) {
      await expect(removeButtons.nth(i)).toBeVisible();
    }

    // 11. Verify Quantity spinbuttons for cart items are functional
    const quantityInputs = page.locator('input[type="number"]');
    const quantityCount = await quantityInputs.count();
    expect(quantityCount).toBeGreaterThan(0);
    
    // Test quantity spinbutton by changing first product quantity
    const firstQuantityInput = quantityInputs.first();
    const initialValue = await firstQuantityInput.inputValue();
    expect(initialValue).toBe('1');
    await firstQuantityInput.fill('2');
    const updatedValue = await firstQuantityInput.inputValue();
    expect(updatedValue).toBe('2');

    // 12. Click Checkout button to navigate to checkout page
    await page.getByRole('button', { name: 'Checkout' }).click();

    // 13. Verify Terms & Conditions checkbox and label are properly aligned
    const termsCheckbox = page.getByRole('checkbox', { name: 'I agree with the term & Conditions' });
    await expect(termsCheckbox).toBeVisible();

    // Verify checkbox is properly positioned (unchecked by default)
    await expect(termsCheckbox).not.toBeChecked();

    // Verify Terms & Conditions label text is visible next to checkbox
    const termsLabel = page.getByText('I agree with the term & Conditions');
    await expect(termsLabel).toBeVisible();

    // Verify Purchase button is visible and interactive
    await expect(page.getByRole('button', { name: 'Purchase' })).toBeVisible();
  });
});
