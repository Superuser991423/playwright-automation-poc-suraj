
import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;

  readonly productNames: Locator;
  readonly addToCartButton: Locator;
  readonly continueShoppingButton: Locator;

  readonly cartItems: Locator;
  readonly quantityInput: Locator;
  readonly removeButton: Locator;
  readonly emptyCartMessage: Locator;
  readonly cartTotal: Locator;

  constructor(page: Page) {
    this.page = page;

    // Product listing
    this.productNames = page.getByTestId('product-name');

    // Product details
    this.addToCartButton = page.getByTestId('add-to-cart');

    // Cart controls
    this.continueShoppingButton =
      page.getByTestId('continue-shopping');

    this.cartItems = page.locator('app-cart tbody tr');

    this.quantityInput =
      page.getByTestId('product-quantity');

    this.removeButton = page.locator('a.btn-danger');

    this.emptyCartMessage = page
      .locator('app-cart')
      .getByText(
        'The cart is empty. Nothing to display.',
        { exact: false }
      );

    this.cartTotal = page.getByTestId('cart-total');
  }

  // Get base URL
  private getBaseUrl(): string {
    const baseUrl = process.env.TOOLSHOP_BASE_URL;

    if (!baseUrl) {
      throw new Error(
        'TOOLSHOP_BASE_URL is missing from .env'
      );
    }

    return baseUrl.replace(/\/$/, '');
  }

  // Navigate to Toolshop homepage
  async navigateHome(): Promise<void> {
    await this.page.goto(this.getBaseUrl());

    await expect(this.productNames.first()).toBeVisible();
  }

  // Navigate to cart page
  async navigate(): Promise<void> {
    await this.page.goto(
      `${this.getBaseUrl()}/checkout`
    );

    await expect(this.page).toHaveURL(/checkout/);
  }

  // Open product from listing using exact name
  async openProduct(productName: string): Promise<void> {
    const product = this.productNames.filter({
      hasText: new RegExp(
        `^\\s*${productName.replace(
          /[.*+?^${}()|[\]\\]/g,
          '\\$&'
        )}\\s*$`
      ),
    });

    await expect(product).toHaveCount(1);

    await product.click();

    await expect(this.addToCartButton).toBeVisible();
  }

  
async addProductToCart(): Promise<void> {
  // Click Add to Cart
  await this.addToCartButton.click();

  // Wait for successful add-to-cart confirmation
  await expect(
    this.page.getByText(
      'Product added to shopping cart.',
      { exact: false }
    )
  ).toBeVisible({
    timeout: 15000,
  });
}


  // Add a product using its name
  async addProductByName(productName: string): Promise<void> {
    await this.navigateHome();

    await this.openProduct(productName);

    await this.addProductToCart();
  }

  // Find exact product row in cart
  getProductRow(productName: string): Locator {
    return this.cartItems.filter({
      has: this.page.getByText(productName, {
        exact: true,
      }),
    });
  }

  // Verify product exists in cart
  async verifyProductInCart(
    productName: string
  ): Promise<void> {
    await expect(
      this.getProductRow(productName)
    ).toHaveCount(1);
  }

  // Get number of cart product rows
  async getCartItemCount(): Promise<number> {
    return this.cartItems.count();
  }

  // Update quantity for a specific product
  async updateProductQuantity(
    productName: string,
    quantity: number
  ): Promise<void> {
    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new Error(
        'Quantity must be a positive integer'
      );
    }

    const productRow = this.getProductRow(productName);

    await expect(productRow).toHaveCount(1);

    const input = productRow.getByTestId(
      'product-quantity'
    );

    await input.fill(String(quantity));

    await input.press('Tab');

    await expect(input).toHaveValue(String(quantity));
  }

  // Read quantity from cart
  async getProductQuantity(
    productName: string
  ): Promise<number> {
    const productRow = this.getProductRow(productName);

    const input = productRow.getByTestId(
      'product-quantity'
    );

    const value = await input.inputValue();

    return Number(value);
  }

  // Convert displayed money to integer cents
  private parseMoneyToCents(text: string): number {
    const amount = Number(
      text.replace(/[^0-9.-]/g, '')
    );

    if (!Number.isFinite(amount)) {
      throw new Error(`Invalid price: ${text}`);
    }

    return Math.round(amount * 100);
  }

  // Get product unit price in cents
  async getProductPriceCents(
    productName: string
  ): Promise<number> {
    const row = this.getProductRow(productName);

    await expect(row).toHaveCount(1);

    const priceText = await row
      .locator('td')
      .nth(2)
      .innerText();

    return this.parseMoneyToCents(priceText);
  }

  // Get product subtotal in cents
  async getProductSubtotalCents(
    productName: string
  ): Promise<number> {
    const row = this.getProductRow(productName);

    await expect(row).toHaveCount(1);

    const subtotalText = await row
      .locator('td')
      .nth(3)
      .innerText();

    return this.parseMoneyToCents(subtotalText);
  }

  // Get cart grand total in cents
  async getCartTotalCents(): Promise<number> {
    const totalText = await this.cartTotal.innerText();

    return this.parseMoneyToCents(totalText);
  }

  // Existing helper: first quantity input
  async updateQuantity(quantity: number): Promise<void> {
    await this.quantityInput.first().fill(
      String(quantity)
    );

    await this.quantityInput.first().press('Tab');
  }

  // Existing helper: remove first product
  async removeProduct(): Promise<void> {
    await this.removeButton.first().click();
  }

  // Check whether cart is empty
  async isCartEmpty(): Promise<boolean> {
    return this.emptyCartMessage.isVisible();
  }
}
