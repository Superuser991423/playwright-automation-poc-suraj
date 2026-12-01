import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;

  readonly inventoryContainer: Locator;
  readonly productCards: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;
  readonly productDescriptions: Locator;

  readonly productDetailName: Locator;
  readonly productDetailPrice: Locator;
  readonly backToProductsButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Inventory page
    this.inventoryContainer = page.getByTestId(
      'inventory-container'
    );

    // Product listing
    this.productCards = page.getByTestId(
      'inventory-item'
    );

    // Product names
    this.productNames = page.getByTestId(
      'inventory-item-name'
    );

    // Product prices
    this.productPrices = page.getByTestId(
      'inventory-item-price'
    );

    // Product descriptions
    this.productDescriptions = page.getByTestId(
      'inventory-item-desc'
    );

    // Product details page
    this.productDetailName = page.getByTestId(
      'inventory-item-name'
    );

    this.productDetailPrice = page.getByTestId(
      'inventory-item-price'
    );

    // Back button
    this.backToProductsButton = page.getByTestId(
      'back-to-products'
    );
  }

  // C3_TC01: Verify inventory page
  async verifyInventoryPage(): Promise<void> {
    await expect(this.page).toHaveURL(
      /inventory\.html/,
      { timeout: 15000 }
    );

    await expect(
      this.inventoryContainer
    ).toBeVisible();

    await expect(
      this.productCards.first()
    ).toBeVisible();

    console.log('Inventory page opened successfully');
    console.log('C3 Inventory Page Validation: PASSED');
  }

  // C3_TC02: Verify product count
  async verifyProductListing(): Promise<void> {
    await expect(this.productCards).toHaveCount(6, {
      timeout: 15000,
    });

    const count = await this.productCards.count();

    console.log('Total products displayed:', count);
    console.log('C3 Product Listing Validation: PASSED');
  }

  // C3_TC03: Verify product names
  async verifyProductNames(): Promise<void> {
    await expect(this.productNames).toHaveCount(6);

    const names = await this.productNames.allTextContents();

    expect(names).toHaveLength(6);

    for (const name of names) {
      expect(name.trim()).not.toBe('');
    }

    console.log('Product names:', names);
    console.log('C3 Product Names Validation: PASSED');
  }

  // C3_TC04: Verify product prices
  async verifyProductPrices(): Promise<void> {
    await expect(this.productPrices).toHaveCount(6);

    const prices = await this.productPrices.allTextContents();

    expect(prices).toHaveLength(6);

    for (const priceText of prices) {
      const trimmedPrice = priceText.trim();

      expect(trimmedPrice).toMatch(
        /^\$\d+\.\d{2}$/
      );

      const price = Number(
        trimmedPrice.replace('$', '')
      );

      expect(Number.isFinite(price)).toBe(true);
      expect(price).toBeGreaterThan(0);
    }

    console.log('Product prices:', prices);
    console.log('C3 Product Prices Validation: PASSED');
  }

  // C3_TC05: Open first product
  async openFirstProduct(): Promise<string> {
    await expect(this.productNames.first()).toBeVisible();

    const selectedProductName = (
      await this.productNames.first().innerText()
    ).trim();

    await this.productNames.first().click();

    await expect(this.page).toHaveURL(
      /inventory-item\.html/
    );

    console.log('Selected Product:', selectedProductName);
    console.log('Product details page opened');

    return selectedProductName;
  }

  // Verify selected product details
  async verifyProductDetails(
    expectedName: string
  ): Promise<void> {
    await expect(this.productDetailName).toHaveText(
      expectedName
    );

    await expect(this.productDetailPrice).toBeVisible();

    const priceText = (
      await this.productDetailPrice.innerText()
    ).trim();

    expect(priceText).toMatch(/^\$\d+\.\d{2}$/);

    expect(
      Number(priceText.replace('$', ''))
    ).toBeGreaterThan(0);

    await expect(
      this.backToProductsButton
    ).toBeVisible();

    console.log('Product details verified');
  }

  // Return to inventory page
  async backToProducts(): Promise<void> {
    await this.backToProductsButton.click();

    await expect(this.page).toHaveURL(
      /inventory\.html/
    );

    await expect(
      this.inventoryContainer
    ).toBeVisible();

    await expect(
      this.productCards
    ).toHaveCount(6);

    console.log('Returned to inventory page');
    console.log('C3 Product Details Validation: PASSED');
  }
}