
import { Page, Locator } from '@playwright/test';

export class ToolshopPage {
  readonly page: Page;

  // A3 - Search and Filter locators
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly searchResetButton: Locator;

  readonly categorySection: Locator;
  readonly brandSection: Locator;
  readonly categoryOptions: Locator;
  readonly brandOptions: Locator;

  readonly ecoFriendlyFilter: Locator;

  // Product locators
  readonly productCards: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;

  // A4 - Sorting locator
  readonly sortDropdown: Locator;

  constructor(page: Page) {
    this.page = page;

    // Search locators
    this.searchInput = page.getByTestId('search-query');
    this.searchButton = page.getByTestId('search-submit');
    this.searchResetButton = page.getByTestId('search-reset');

    // Filter locators
    this.categorySection = page.getByText('By category:', {
      exact: true,
    });

    this.brandSection = page.getByText('By brand:', {
      exact: true,
    });

    this.categoryOptions = page.locator(
      'input[name="category_id"]'
    );

    this.brandOptions = page.locator(
      'input[name="brand_id"]'
    );

    this.ecoFriendlyFilter = page.getByTestId(
      'eco-friendly-filter'
    );

    // Product locators
    this.productCards = page.locator(
      'a.card[data-test^="product-"]'
    );

    this.productNames = page.getByTestId('product-name');
    this.productPrices = page.getByTestId('product-price');

    // A4 - Sorting dropdown
    this.sortDropdown = page.getByTestId('sort');
  }

  // Common navigation

  async navigate(): Promise<void> {
    const baseUrl = process.env.TOOLSHOP_BASE_URL;

    if (!baseUrl) {
      throw new Error(
        'TOOLSHOP_BASE_URL is missing from .env'
      );
    }

    await this.page.goto(baseUrl, {
      waitUntil: 'domcontentloaded',
      timeout: 60000,
    });
  }

  // A3 - Search methods

  async searchProduct(productName: string): Promise<void> {
    await this.searchInput.waitFor({
      state: 'visible',
    });

    await this.searchInput.fill(productName);
    await this.searchButton.click();
  }

  async getProductNames(): Promise<string[]> {
    return this.productNames.allTextContents();
  }

  async getProductCount(): Promise<number> {
    return this.productCards.count();
  }

  // A3 - Filter methods

  async getCategoryOptionCount(): Promise<number> {
    return this.categoryOptions.count();
  }

  async getBrandOptionCount(): Promise<number> {
    return this.brandOptions.count();
  }

  async selectFirstCategory(): Promise<void> {
    await this.categoryOptions.first().check();
  }

  async selectFirstBrand(): Promise<void> {
    await this.brandOptions.first().check();
  }

  async selectEcoFriendlyFilter(): Promise<void> {
    await this.ecoFriendlyFilter.check();
  }

  async resetSearch(): Promise<void> {
    await this.searchResetButton.click();
  }

  // A4 - Sorting methods

  async selectSortOption(option: string): Promise<void> {
    await this.sortDropdown.waitFor({
      state: 'visible',
    });

    await this.sortDropdown.selectOption({
      label: option,
    });
  }

  async getProductPrices(): Promise<number[]> {
    const prices = await this.productPrices.allTextContents();

    return prices
      .map(price =>
        Number(price.replace(/[^0-9.]/g, ''))
      )
      .filter(price => Number.isFinite(price));
  }

  async getProductNamesAndCo2Ratings(): Promise<
    { name: string; rating: string }[]
  > {
    return this.productCards.evaluateAll(cards =>
      cards.map(card => {
        const name =
          card
            .querySelector('[data-test="product-name"]')
            ?.textContent?.trim() ?? '';

        const ratingElement = Array.from(
          card.querySelectorAll('[class]')
        ).find(element =>
          /rating-[a-e]/i.test(
            String(element.className)
          )
        );

        const ratingClass = String(
          ratingElement?.className ?? ''
        );

        const rating =
          ['a', 'b', 'c', 'd', 'e'].find(value =>
            new RegExp(`rating-${value}`, 'i').test(
              ratingClass
            )
          )?.toUpperCase() ?? '';

        return {
          name,
          rating,
        };
      })
    );
  }
}
