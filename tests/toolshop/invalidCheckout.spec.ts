import { test, expect } from '@playwright/test';
import { CheckoutPage } from '../../src/pages/toolshop/CheckoutPage';

test.describe('Toolshop - A7 Invalid Checkout Validation', () => {

  test.beforeEach(async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);

    // Step 1: Open Toolshop
    await checkoutPage.navigate();

    // Step 2: Select product
    await checkoutPage.selectProduct('Combination Pliers');

    // Step 3: Add product to cart
    await checkoutPage.addProductToCart();

    // Step 4: Open cart
    await checkoutPage.openCart();

    // Step 5: Proceed to checkout
    await checkoutPage.proceedToCheckout();
  });

  // TC01: Verify required Guest fields
  test(
    '@ui @negative A7_TC01 - Required guest fields validation',
    async ({ page }) => {
      const checkoutPage = new CheckoutPage(page);

      // Open Guest tab
      await checkoutPage.guestTab.click();

      // Submit without entering details
      await checkoutPage.guestSubmitButton.click();

      // Verify required Email validation
      await expect(
        checkoutPage.guestEmailInput
      ).toHaveAttribute('aria-invalid', 'true');

      // Verify required First Name validation
      await expect(
        checkoutPage.guestFirstNameInput
      ).toHaveAttribute('aria-invalid', 'true');

      // Verify required Last Name validation
      await expect(
        checkoutPage.guestLastNameInput
      ).toHaveAttribute('aria-invalid', 'true');

      console.log(
        'A7_TC01 PASSED: Required guest fields validated'
      );
    }
  );

  // TC02: Verify invalid Email format
  test(
    '@ui @negative A7_TC02 - Invalid guest email validation',
    async ({ page }) => {
      const checkoutPage = new CheckoutPage(page);

      // Open Guest tab
      await checkoutPage.guestTab.click();

      // Enter invalid email
      await checkoutPage.guestEmailInput.fill('invalid-email');

      // Enter valid First Name
      await checkoutPage.guestFirstNameInput.fill('Suraj');

      // Enter valid Last Name
      await checkoutPage.guestLastNameInput.fill('Maurya');

      // Trigger Email validation
      await checkoutPage.guestEmailInput.blur();

      // Verify invalid Email value
      await expect(
        checkoutPage.guestEmailInput
      ).toHaveValue('invalid-email');

      // Verify Angular marks Email as invalid
      await expect(
        checkoutPage.guestEmailInput
      ).toHaveClass(/ng-invalid/);

      // Verify Guest form remains open
      await expect(
        checkoutPage.guestSubmitButton
      ).toBeVisible();

      console.log(
        'A7_TC02 PASSED: Invalid guest email rejected'
      );
    }
  );

  // TC03: Verify missing Billing Address
  test(
    '@ui @negative A7_TC03 - Missing billing address validation',
    async ({ page }) => {
      const checkoutPage = new CheckoutPage(page);

      // Complete Guest Checkout with valid details
      await checkoutPage.continueAsGuest();

      // Verify Billing Address page opened
      await expect(
        checkoutPage.countryDropdown
      ).toBeVisible();

      // Do not fill any Billing Address fields

      // Verify Proceed button is disabled
      await expect(
        checkoutPage.billingProceedButton
      ).toBeDisabled();

      // Verify user remains on Billing Address
      await expect(
        checkoutPage.countryDropdown
      ).toBeVisible();

      console.log(
        'A7_TC03 PASSED: Missing billing address blocked'
      );
    }
  );

});