
import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly quantityInput: Locator;
  readonly removeButton: Locator;
  readonly emptyCartMessage: Locator;
  readonly cartItems: Locator;

  constructor(page: Page) {
    this.page = page;

    // Product quantity input
    this.quantityInput = page.getByTestId('product-quantity');

    // Remove product button
    this.removeButton = page.locator('a.btn-danger');

    // Empty cart message
    this.emptyCartMessage = page
      .locator('app-cart')
      .getByText(
        'The cart is empty. Nothing to display.',
        { exact: false }
      );

    // Cart product rows
    this.cartItems = page.locator('app-cart tbody tr');
  }

  // Navigate to cart page
  async navigate(): Promise<void> {
    await this.page.goto(
      'https://practicesoftwaretesting.com/checkout'
    );
  }

  // Get total cart products
  async getCartItemCount(): Promise<number> {
    return await this.cartItems.count();
  }

  // Update product quantity
  async updateQuantity(quantity: number): Promise<void> {
    await this.quantityInput.fill(String(quantity));
    await this.quantityInput.press('Tab');
  }

  // Remove product from cart
  async removeProduct(): Promise<void> {
    await this.removeButton.click();
  }

  // Check whether cart is empty
  async isCartEmpty(): Promise<boolean> {
    return await this.emptyCartMessage.isVisible();
  }
}
