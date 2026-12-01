import { Page, Locator, expect } from '@playwright/test';

export class SortingPage {
  readonly page: Page;

  readonly sortDropdown: Locator;
  readonly productCards: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;

  constructor(page: Page) {
    this.page = page;

    // Sorting dropdown
    this.sortDropdown = page.getByTestId(
      'product-sort-container'
    );

    // Product cards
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
  }

  // Verify sorting page is ready
  async verifySortingPage(): Promise<void> {
    await expect(this.page).toHaveURL(/inventory\.html/);

    await expect(this.sortDropdown).toBeVisible();

    await expect(this.productCards).toHaveCount(6);

    console.log('Sorting page ready');
  }

  // Select sorting option
  async selectSortingOption(
    option: 'az' | 'za' | 'lohi' | 'hilo'
  ): Promise<void> {
    await this.sortDropdown.selectOption(option);

    await expect(this.sortDropdown).toHaveValue(option);

    console.log('Selected sorting option:', option);
  }

  // Get displayed product names
  private async getProductNames(): Promise<string[]> {
    await expect(this.productNames).toHaveCount(6);

    const names = await this.productNames.allTextContents();

    return names.map(name => name.trim());
  }

  // Get displayed product prices
  private async getProductPrices(): Promise<number[]> {
    await expect(this.productPrices).toHaveCount(6);

    const priceTexts = await this.productPrices.allTextContents();

    return priceTexts.map(priceText => {
      const price = Number(
        priceText.trim().replace('$', '')
      );

      expect(Number.isFinite(price)).toBe(true);

      return price;
    });
  }

  // C4_TC01 - Name A to Z
  async verifyNameAscending(): Promise<void> {
    const actualNames = await this.getProductNames();

    const expectedNames = [...actualNames].sort(
      (a, b) => a.localeCompare(b, 'en')
    );

    expect(actualNames).toEqual(expectedNames);

    console.log('Actual Names:', actualNames);
    console.log('C4 Name A to Z Validation: PASSED');
  }

  // C4_TC02 - Name Z to A
  async verifyNameDescending(): Promise<void> {
    const actualNames = await this.getProductNames();

    const expectedNames = [...actualNames].sort(
      (a, b) => b.localeCompare(a, 'en')
    );

    expect(actualNames).toEqual(expectedNames);

    console.log('Actual Names:', actualNames);
    console.log('C4 Name Z to A Validation: PASSED');
  }

  // C4_TC03 - Price Low to High
  async verifyPriceAscending(): Promise<void> {
    const actualPrices = await this.getProductPrices();

    const expectedPrices = [...actualPrices].sort(
      (a, b) => a - b
    );

    expect(actualPrices).toEqual(expectedPrices);

    console.log('Actual Prices:', actualPrices);
    console.log('C4 Price Low to High Validation: PASSED');
  }

  // C4_TC04 - Price High to Low
  async verifyPriceDescending(): Promise<void> {
    const actualPrices = await this.getProductPrices();

    const expectedPrices = [...actualPrices].sort(
      (a, b) => b - a
    );

    expect(actualPrices).toEqual(expectedPrices);

    console.log('Actual Prices:', actualPrices);
    console.log('C4 Price High to Low Validation: PASSED');
  }
}