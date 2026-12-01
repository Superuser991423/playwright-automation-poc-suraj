import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;

  // Checkout information
  readonly checkoutButton: Locator;
  readonly pageTitle: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;

  // Checkout overview
  readonly overviewItems: Locator;
  readonly subtotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly finishButton: Locator;

  // Order confirmation
  readonly confirmationHeader: Locator;
  readonly confirmationText: Locator;
  readonly backHomeButton: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;

    this.checkoutButton = page.getByTestId('checkout');

    this.pageTitle = page.getByTestId('title');

    this.firstNameInput = page.getByTestId('firstName');
    this.lastNameInput = page.getByTestId('lastName');
    this.postalCodeInput = page.getByTestId('postalCode');

    this.continueButton = page.getByTestId('continue');

    this.overviewItems = page.getByTestId('inventory-item');

    this.subtotalLabel = page.getByTestId('subtotal-label');
    this.taxLabel = page.getByTestId('tax-label');
    this.totalLabel = page.getByTestId('total-label');

    this.finishButton = page.getByTestId('finish');

    this.confirmationHeader = page.getByTestId(
      'complete-header'
    );

    this.confirmationText = page.getByTestId(
      'complete-text'
    );

    this.backHomeButton = page.getByTestId(
      'back-to-products'
    );

    this.cartBadge = page.getByTestId(
      'shopping-cart-badge'
    );
  }

  // Step 1: Open checkout
  async openCheckout(): Promise<void> {
    await expect(this.page).toHaveURL(/cart\.html/);

    await expect(this.checkoutButton).toBeVisible();
    await expect(this.checkoutButton).toBeEnabled();

    await this.checkoutButton.click();

    await expect(this.page).toHaveURL(
      /checkout-step-one\.html/,
      { timeout: 15000 }
    );

    await expect(this.pageTitle).toHaveText(
      'Checkout: Your Information'
    );

    await expect(this.firstNameInput).toBeVisible();
    await expect(this.lastNameInput).toBeVisible();
    await expect(this.postalCodeInput).toBeVisible();

    console.log('Checkout information page opened');
    console.log('C6 Checkout Page Validation: PASSED');
  }

  // Step 2: Enter customer information
  async enterCustomerInformation(
    firstName: string,
    lastName: string,
    postalCode: string
  ): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);

    await expect(this.firstNameInput).toHaveValue(firstName);
    await expect(this.lastNameInput).toHaveValue(lastName);
    await expect(this.postalCodeInput).toHaveValue(postalCode);

    console.log('Customer information entered');
  }

  // Step 3: Continue to overview
  async continueToOverview(): Promise<void> {
    await expect(this.continueButton).toBeEnabled();

    await this.continueButton.click();

    await expect(this.page).toHaveURL(
      /checkout-step-two\.html/,
      { timeout: 15000 }
    );

    await expect(this.pageTitle).toHaveText(
      'Checkout: Overview'
    );

    await expect(this.overviewItems.first()).toBeVisible();

    console.log('Checkout overview opened');
    console.log('C6 Customer Information Validation: PASSED');
  }

  // Verify purchased product
  async verifyOrderProduct(
    productName: string,
    expectedPrice: string
  ): Promise<void> {
    const product = this.overviewItems.filter({
      has: this.page
        .getByTestId('inventory-item-name')
        .getByText(productName, { exact: true }),
    });

    await expect(product).toHaveCount(1);

    await expect(
      product.getByTestId('inventory-item-name')
    ).toHaveText(productName);

    await expect(
      product.getByTestId('inventory-item-price')
    ).toHaveText(expectedPrice);

    console.log('Order product verified:', productName);
    console.log('Product price verified:', expectedPrice);
  }

  // Convert amount to cents to avoid floating-point errors
  private parseAmount(label: string): number {
    const match = label.match(/\$(\d+)\.(\d{2})/);

    if (!match) {
      throw new Error(`Invalid price format: ${label}`);
    }

    return Number(match[1]) * 100 + Number(match[2]);
  }

  // Step 4: Verify order summary calculations
  async verifyOrderSummary(
    expectedSubtotal: number
  ): Promise<void> {
    await expect(this.subtotalLabel).toBeVisible();
    await expect(this.taxLabel).toBeVisible();
    await expect(this.totalLabel).toBeVisible();

    const subtotalText = await this.subtotalLabel.innerText();
    const taxText = await this.taxLabel.innerText();
    const totalText = await this.totalLabel.innerText();

    const subtotal = this.parseAmount(subtotalText);
    const tax = this.parseAmount(taxText);
    const total = this.parseAmount(totalText);

    // Expected amount passed in dollars
    const expectedSubtotalCents = Math.round(
      expectedSubtotal * 100
    );

    expect(subtotal).toBe(expectedSubtotalCents);

    expect(tax).toBeGreaterThanOrEqual(0);

    expect(total).toBe(subtotal + tax);

    console.log(
      'Item subtotal:',
      (subtotal / 100).toFixed(2)
    );

    console.log(
      'Tax:',
      (tax / 100).toFixed(2)
    );

    console.log(
      'Order total:',
      (total / 100).toFixed(2)
    );

    console.log('C6 Order Summary Validation: PASSED');
  }

  // Step 5: Complete order
  async finishOrder(): Promise<void> {
    await expect(this.finishButton).toBeVisible();
    await expect(this.finishButton).toBeEnabled();

    await this.finishButton.click();

    await expect(this.page).toHaveURL(
      /checkout-complete\.html/,
      { timeout: 15000 }
    );

    console.log('Finish button clicked');
    console.log('Order completion page opened');
  }

  // Step 6: Verify successful order
  async verifyOrderConfirmation(): Promise<void> {
    await expect(this.confirmationHeader).toBeVisible();

    await expect(this.confirmationHeader).toHaveText(
      'Thank you for your order!'
    );

    await expect(this.confirmationText).toBeVisible();

    await expect(this.backHomeButton).toBeVisible();

    console.log('Order confirmation verified');
    console.log('C6 Order Confirmation Validation: PASSED');
  }

  // Step 7: Return to inventory
  async backToProducts(): Promise<void> {
    await this.backHomeButton.click();

    await expect(this.page).toHaveURL(
      /inventory\.html/
    );

    await expect(
      this.page.getByTestId('inventory-container')
    ).toBeVisible();

    // Successful checkout should clear the cart
    await expect(this.cartBadge).toHaveCount(0);

    console.log('Returned to inventory page');
    console.log('Cart cleared after checkout');
  }
}