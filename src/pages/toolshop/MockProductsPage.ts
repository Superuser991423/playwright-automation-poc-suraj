import { Page, Locator, expect } from '@playwright/test';

export class MockProductsPage {
  readonly page: Page;
  readonly productCards: Locator;
  readonly emptyStateMessage: Locator;

  private mockedRequests = 0;

  constructor(page: Page) {
    this.page = page;

    // Product cards
    this.productCards = page.locator('a.card');

    // Empty-state message
    this.emptyStateMessage = page.getByText(
      'There are no products found.',
      { exact: true }
    );
  }

  // Step 1: Mock products API
  async mockEmptyProducts(): Promise<void> {
    await this.page.route(
      /\/products(?:\/search)?(?:\?.*)?$/,
      async (route) => {
        const emptyResponse = {
          current_page: 1,
          data: [],
          first_page_url: null,
          from: null,
          last_page: 1,
          last_page_url: null,
          links: [],
          next_page_url: null,
          path: '',
          per_page: 9,
          prev_page_url: null,
          to: null,
          total: 0,
        };

        this.mockedRequests++;

        console.log(
          'Products API mocked:',
          route.request().method(),
          route.request().url()
        );

        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify(emptyResponse),
        });
      }
    );
  }

  // Step 2: Open Toolshop homepage
  async navigate(): Promise<void> {
    const baseUrl = process.env.TOOLSHOP_BASE_URL;

    if (!baseUrl) {
      throw new Error(
        'TOOLSHOP_BASE_URL is missing from .env'
      );
    }

    await this.page.goto(baseUrl);
  }

  // Step 3: Verify API was mocked
  async verifyApiWasMocked(): Promise<void> {
    await expect.poll(
      () => this.mockedRequests,
      {
        message: 'Products API should be mocked',
        timeout: 15000,
      }
    ).toBeGreaterThan(0);

    console.log(
      'Products API mock requests:',
      this.mockedRequests
    );
  }

  // Step 4: Verify no product cards
  async verifyEmptyProducts(): Promise<void> {
    await expect(this.productCards).toHaveCount(0, {
      timeout: 15000,
    });

    console.log('Product cards displayed: 0');
  }

  // Step 5: Verify visible empty-state message
  async verifyEmptyStateMessage(): Promise<void> {
    await expect(this.emptyStateMessage).toBeVisible({
      timeout: 15000,
    });

    await expect(this.emptyStateMessage).toHaveText(
      'There are no products found.'
    );

    console.log('Empty-state message verified');
  }
}