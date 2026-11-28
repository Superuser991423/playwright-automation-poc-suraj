import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;

  // Product and cart locators
  readonly addToCartButton: Locator;
  readonly cartButton: Locator;
  readonly cartProductRows: Locator;
  readonly proceedToCheckoutButton: Locator;

  // Guest checkout locators
  readonly guestTab: Locator;
  readonly guestEmailInput: Locator;
  readonly guestFirstNameInput: Locator;
  readonly guestLastNameInput: Locator;
  readonly guestSubmitButton: Locator;
  readonly guestProceedButton: Locator;

  // Billing address locators
  readonly countryDropdown: Locator;
  readonly postalCodeInput: Locator;
  readonly houseNumberInput: Locator;
  readonly streetInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly billingProceedButton: Locator;

  // Payment locators
  readonly paymentMethodDropdown: Locator;
  readonly bankNameInput: Locator;
  readonly accountNameInput: Locator;
  readonly accountNumberInput: Locator;
  readonly checkPaymentButton: Locator;
  readonly paymentSuccessMessage: Locator;
  readonly confirmButton: Locator;

  // Final confirmation
  readonly orderConfirmationMessage: Locator;

  private selectedProductName = '';

  constructor(page: Page) {
    this.page = page;

    // Product and Cart
    this.addToCartButton = page.getByTestId('add-to-cart');

    this.cartButton = page.getByTestId('nav-cart');

    this.cartProductRows = page.locator('app-cart tbody tr');

    this.proceedToCheckoutButton = page.getByTestId('proceed-1');

    // Guest Checkout
    this.guestTab = page.getByRole('tab', {
      name: 'Continue as Guest',
    });

    this.guestEmailInput = page.getByTestId('guest-email');

    this.guestFirstNameInput = page.getByPlaceholder(
      'Your first name'
    );

    this.guestLastNameInput = page.getByPlaceholder(
      'Your last name'
    );

    this.guestSubmitButton = page.getByTestId('guest-submit');

    // Button displayed AFTER successful guest submission
    this.guestProceedButton = page.getByRole('button', {
      name: 'Proceed to checkout',
    });

    // Billing Address
    this.countryDropdown = page.getByRole('combobox').first();

    this.postalCodeInput = page.getByPlaceholder(
      'Your Postcode *'
    );

    this.houseNumberInput = page.getByPlaceholder(
      'e.g. 42 *'
    );

    this.streetInput = page.getByPlaceholder(
      'Your Street *'
    );

    this.cityInput = page.getByPlaceholder(
      'Your City *'
    );

    this.stateInput = page.getByPlaceholder('State *');

    this.billingProceedButton = page.getByRole('button', {
      name: 'Proceed to checkout',
    });

    // Payment
    this.paymentMethodDropdown = page.getByRole(
      'combobox'
    ).first();

    this.bankNameInput = page.getByPlaceholder(
      'Bank Name'
    );

    this.accountNameInput = page.getByPlaceholder(
      'Account Name'
    );

    this.accountNumberInput = page.getByPlaceholder(
      'Account Number'
    );

    this.checkPaymentButton = page.getByRole('button', {
      name: 'Check payment',
    });

    this.paymentSuccessMessage = page.getByText(
      'Payment was successful',
      { exact: false }
    );

    this.confirmButton = page.getByRole('button', {
      name: 'Confirm',
      exact: true,
    });

    this.orderConfirmationMessage = page.getByText(
      /Thanks for your order! Your invoice number is INV-/i
    );
  }

  // Step 1: Navigate to Toolshop
  async navigate(): Promise<void> {
    const baseUrl = process.env.TOOLSHOP_BASE_URL;

    if (!baseUrl) {
      throw new Error(
        'TOOLSHOP_BASE_URL is missing from .env'
      );
    }

    await this.page.goto(baseUrl);
  }

  // Step 2: Select product
  async selectProduct(productName: string): Promise<void> {
    const product = this.page.getByText(productName, {
      exact: true,
    }).first();

    await expect(product).toBeVisible({
      timeout: 20000,
    });

    await product.click();

    await expect(this.addToCartButton).toBeVisible({
      timeout: 10000,
    });

    this.selectedProductName = productName;

    console.log('Selected Product:', productName);
  }

  // Step 3: Add product to cart
  async addProductToCart(): Promise<void> {
    await expect(this.addToCartButton).toBeEnabled();

    await this.addToCartButton.click();

    console.log('Add to cart button clicked');
  }

  // Step 4: Open cart and verify selected product
  async openCart(): Promise<void> {
    await expect(this.cartButton).toBeVisible({
      timeout: 15000,
    });

    await this.cartButton.click();

    await expect(this.page).toHaveURL(/checkout/);

    if (!this.selectedProductName) {
      throw new Error('Product has not been selected');
    }

    await expect(
      this.cartProductRows.filter({
        hasText: this.selectedProductName,
      })
    ).toHaveCount(1, {
      timeout: 15000,
    });

    console.log(
      'Product verified in cart:',
      this.selectedProductName
    );
  }

  // Step 5: Proceed from Cart to Sign In
  async proceedToCheckout(): Promise<void> {
    await expect(
      this.proceedToCheckoutButton
    ).toBeVisible({
      timeout: 15000,
    });

    await this.proceedToCheckoutButton.click();

    await expect(this.guestTab).toBeVisible({
      timeout: 15000,
    });

    console.log('Checkout sign-in step opened');
  }

  // Step 6: Continue as Guest
  async continueAsGuest(): Promise<void> {
    // Open Guest tab
    await this.guestTab.click();

    // Generate unique email
    const guestEmail = `guest${Date.now()}@example.com`;

    // Enter guest details
    await this.guestEmailInput.fill(guestEmail);

    await this.guestFirstNameInput.fill('Suraj');

    await this.guestLastNameInput.fill('Maurya');

    // Submit Guest form
    await expect(this.guestSubmitButton).toBeEnabled();

    await this.guestSubmitButton.click();

    // Verify guest details were accepted
    await expect(
      this.page.getByText(
        `Continuing as guest: Suraj Maurya (${guestEmail})`
      )
    ).toBeVisible({
      timeout: 15000,
    });

    console.log('Guest details accepted:', guestEmail);

    // IMPORTANT: Additional Proceed to checkout button
    await expect(this.guestProceedButton).toBeVisible();

    await this.guestProceedButton.click();

    // Now Billing Address should appear
    await expect(this.countryDropdown).toBeVisible({
      timeout: 15000,
    });

    console.log('Billing Address page opened');
  }

  // Step 7: Fill Billing Address
  async fillBillingAddress(): Promise<void> {
    await expect(this.countryDropdown).toBeVisible();

    await this.countryDropdown.selectOption({
      label: 'India',
    });

    await this.postalCodeInput.fill('160055');

    await this.houseNumberInput.fill('42');

    await this.streetInput.fill('Test Street');

    await this.cityInput.fill('Mohali');

    await this.stateInput.fill('Punjab');

    console.log('Billing address entered');

    await expect(this.billingProceedButton).toBeEnabled();

    await this.billingProceedButton.click();

    await expect(this.paymentMethodDropdown).toBeVisible({
      timeout: 15000,
    });

    console.log('Payment page opened');
  }

  // Step 8: Fill Bank Transfer Details
  async fillPaymentDetails(): Promise<void> {
    await this.paymentMethodDropdown.selectOption({
      label: 'Bank Transfer',
    });

    await this.bankNameInput.fill('Test Bank');

    await this.accountNameInput.fill('Suraj Maurya');

    await this.accountNumberInput.fill('123456789012');

    console.log('Bank Transfer details entered');
  }

  // Step 9: Check Payment
  async checkPayment(): Promise<void> {
    await expect(this.checkPaymentButton).toBeEnabled();

    await this.checkPaymentButton.click();

    await expect(this.paymentSuccessMessage).toBeVisible({
      timeout: 15000,
    });

    console.log('Payment was successful');
  }

  // Step 10: Confirm Order
  async confirmOrder(): Promise<void> {
    await expect(this.confirmButton).toBeVisible({
      timeout: 10000,
    });

    await this.confirmButton.click();

    console.log('Order confirmation submitted');
  }

  // Step 11: Verify Invoice
  async verifyOrderConfirmation(): Promise<void> {
    await expect(this.orderConfirmationMessage).toBeVisible({
      timeout: 20000,
    });

    const confirmationText =
      await this.orderConfirmationMessage.innerText();

    console.log('Order Confirmation:', confirmationText);

    console.log('A6 Checkout Validation: PASSED');
  }
}