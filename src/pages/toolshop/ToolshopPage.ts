
import { Page, Locator, expect } from '@playwright/test';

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

  // Pagination locator
  readonly paginationButtons: Locator;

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

    this.categoryOptions = page.locator('input[name="category_id"]');
    this.brandOptions = page.locator('input[name="brand_id"]');

    this.ecoFriendlyFilter = page.getByTestId('eco-friendly-filter');

    // Product locators
    this.productCards = page.locator(
      'a.card[data-test^="product-"]'
    );

    this.productNames = page.getByTestId('product-name');
    this.productPrices = page.getByTestId('product-price');

    // Sorting locator
    this.sortDropdown = page.getByTestId('sort');

    // Pagination locator
    this.paginationButtons = page.locator(
      '.pagination button[aria-label^="Page-"]'
    );
  }

  // Common navigation
  async navigate(): Promise<void> {
    const baseUrl = process.env.TOOLSHOP_BASE_URL;

    if (!baseUrl) {
      throw new Error('TOOLSHOP_BASE_URL is missing from .env');
    }

    await this.page.goto(baseUrl, {
      waitUntil: 'domcontentloaded',
      timeout: 60000,
    });
  }

  // A3 - Search methods
  async searchProduct(productName: string): Promise<void> {
    await this.searchInput.waitFor({ state: 'visible' });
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
    await this.sortDropdown.waitFor({ state: 'visible' });

    await this.sortDropdown.selectOption({
      label: option,
    });
  }

  async getProductPrices(): Promise<string[]> {
    return this.productPrices.allTextContents();
  }

  // Get product names and CO2 ratings on current page
  async getProductNamesAndCo2Ratings(): Promise<
    { name: string; rating: string }[]
  > {
    return this.productCards.evaluateAll(cards =>
      cards.map(card => {
        const name =
          card.querySelector('[data-test="product-name"]')
            ?.textContent?.trim() ?? '';

        const ratingElement = Array.from(
          card.querySelectorAll('[class]')
        ).find(element =>
          /rating-[a-e]/i.test(String(element.className))
        );

        const ratingClass = String(
          ratingElement?.className ?? ''
        );

        const rating =
          ['a', 'b', 'c', 'd', 'e'].find(value =>
            new RegExp(`rating-${value}`, 'i').test(ratingClass)
          )?.toUpperCase() ?? '';

        return { name, rating };
      })
    );
  }

  // Pagination - Go to a specific page
  async goToPage(pageNumber: number): Promise<void> {
    const pageButton = this.page.getByRole('button', {
      name: `Page-${pageNumber}`,
      exact: true,
    });

    await pageButton.click();

    // Wait until selected page becomes active
    await expect(
      this.page.locator('.pagination .page-item.active')
    ).toContainText(String(pageNumber));

    // Ensure product cards are visible
    await expect(this.productCards.first()).toBeVisible();
  }

  // Pagination - Get total available pages
  async getTotalPages(): Promise<number> {
    const pageCount = await this.paginationButtons.count();

    if (pageCount === 0) {
      return 1;
    }

    const pageLabels = await this.paginationButtons.evaluateAll(
      buttons =>
        buttons.map(button =>
          Number(button.textContent?.trim())
        )
    );

    const validPages = pageLabels.filter(
      pageNumber =>
        Number.isInteger(pageNumber) && pageNumber > 0
    );

    return Math.max(1, ...validPages);
  }

  // Collect CO2 ratings from all pages
  async getAllProductsWithCo2Ratings(): Promise<
    { name: string; rating: string }[]
  > {
    const allProducts: {
      name: string;
      rating: string;
    }[] = [];

    const totalPages = await this.getTotalPages();

    for (
      let pageNumber = 1;
      pageNumber <= totalPages;
      pageNumber++
    ) {
      await this.goToPage(pageNumber);

      const products =
        await this.getProductNamesAndCo2Ratings();

      allProducts.push(...products);
    }

    return allProducts;
  }
}
