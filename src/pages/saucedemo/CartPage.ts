import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;

  readonly cartLink: Locator;
  readonly cartBadge: Locator;
  readonly cartItems: Locator;
  readonly cartTitle: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Shopping cart icon
    this.cartLink = page.getByTestId('shopping-cart-link');

    // Shopping cart quantity badge
    this.cartBadge = page.getByTestId('shopping-cart-badge');

    // Items inside cart
    this.cartItems = page.getByTestId('inventory-item');

    // Cart page title
    this.cartTitle = page.getByTestId('title');

    // Continue Shopping
    this.continueShoppingButton = page.getByTestId(
      'continue-shopping'
    );
  }

  // Find product on inventory page
  private inventoryProduct(productName: string): Locator {
    return this.page.getByTestId('inventory-item').filter({
      has: this.page.getByTestId('inventory-item-name')
        .getByText(productName, { exact: true }),
    });
  }

  // Find product inside cart
  private cartProduct(productName: string): Locator {
    return this.cartItems.filter({
      has: this.page.getByTestId('inventory-item-name')
        .getByText(productName, { exact: true }),
    });
  }

  // Verify inventory page
  async verifyInventoryPage(): Promise<void> {
    await expect(this.page).toHaveURL(/inventory\.html/);

    await expect(
      this.page.getByTestId('inventory-container')
    ).toBeVisible();

    console.log('Inventory page ready for cart testing');
  }

  // Add selected product to cart
  async addProductToCart(productName: string): Promise<void> {
    const product = this.inventoryProduct(productName);

    await expect(product).toBeVisible();

    const addButton = product.getByRole('button', {
      name: 'Add to cart',
    });

    await expect(addButton).toBeVisible();
    await expect(addButton).toBeEnabled();

    await addButton.click();

    // Confirm Add to cart changed to Remove
    await expect(
      product.getByRole('button', { name: 'Remove' })
    ).toBeVisible();

    console.log('Product added to cart:', productName);
  }

  // Verify badge count
  async verifyCartBadge(expectedCount: number): Promise<void> {
    if (expectedCount === 0) {
      await expect(this.cartBadge).toHaveCount(0);
    } else {
      await expect(this.cartBadge).toHaveText(
        String(expectedCount)
      );
    }

    console.log('Cart badge count verified:', expectedCount);
  }

  // Open cart page
  async openCart(): Promise<void> {
    await expect(this.cartLink).toBeVisible();

    await this.cartLink.click();

    await expect(this.page).toHaveURL(/cart\.html/);

    await expect(this.cartTitle).toHaveText('Your Cart');

    console.log('Shopping cart page opened');
  }

  // Verify single product in cart
  async verifyProductInCart(productName: string): Promise<void> {
    const product = this.cartProduct(productName);

    await expect(product).toBeVisible();

    await expect(
      product.getByTestId('inventory-item-name')
    ).toHaveText(productName);

    console.log('Product verified in cart:', productName);
  }

  // Verify product price
  async verifyProductPrice(
    productName: string,
    expectedPrice: string
  ): Promise<void> {
    const product = this.cartProduct(productName);

    await expect(product).toBeVisible();

    await expect(
      product.getByTestId('inventory-item-price')
    ).toHaveText(expectedPrice);

    console.log(
      'Product price verified:',
      productName,
      expectedPrice
    );
  }

  // Verify total items in cart
  async verifyCartItemCount(expectedCount: number): Promise<void> {
    await expect(this.cartItems).toHaveCount(expectedCount);

    console.log('Total cart items verified:', expectedCount);
  }

  // Remove product from cart
  async removeProductFromCart(productName: string): Promise<void> {
    const product = this.cartProduct(productName);

    await expect(product).toBeVisible();

    const removeButton = product.getByRole('button', {
      name: 'Remove',
    });

    await expect(removeButton).toBeVisible();

    await removeButton.click();

    await expect(product).toHaveCount(0);

    console.log('Product removed from cart:', productName);
  }

  // Verify product no longer exists
  async verifyProductRemoved(productName: string): Promise<void> {
    await expect(
      this.cartProduct(productName)
    ).toHaveCount(0);

    console.log('Removed product is not visible:', productName);
  }
}