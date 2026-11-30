import { Page, Locator, expect } from '@playwright/test';

export class FavouritePage {
  readonly page: Page;

  readonly homeLink: Locator;
  readonly globalFeed: Locator;
  readonly articlePreview: Locator;
  readonly favouriteButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Home navigation
    this.homeLink = page.getByRole('link', {
      name: 'Home',
      exact: true,
    });

    // Global Feed
    this.globalFeed = page.getByText('Global Feed', {
      exact: true,
    });

    // First available article in Global Feed
    this.articlePreview = page.locator(
      '.article-preview'
    ).first();

    // Favourite button inside selected article
    this.favouriteButton = this.articlePreview.locator(
      'button.btn'
    ).first();
  }

  // Step 1: Open Global Feed
  async openGlobalFeed(): Promise<void> {
    await this.homeLink.click();

    await expect(this.globalFeed).toBeVisible({
      timeout: 15000,
    });

    await this.globalFeed.click();

    await expect(this.articlePreview).toBeVisible({
      timeout: 15000,
    });

    console.log('Global Feed opened');
  }

  // Step 2: Verify article is available
  async verifyArticleAvailable(): Promise<void> {
    await expect(
      this.articlePreview.locator('h1')
    ).toBeVisible({
      timeout: 15000,
    });

    const articleTitle =
      await this.articlePreview.locator('h1').innerText();

    console.log('Selected Article:', articleTitle);
  }

  // Step 3: Verify initial unfavourite state
  async verifyInitialState(): Promise<void> {
    await expect(this.favouriteButton).toBeVisible();

    await expect(this.favouriteButton).toHaveClass(
      /(?:^|\s)btn-outline-primary(?:\s|$)/
    );

    console.log('Article initially not favourited');
  }

  // Step 4: Favourite article
  async favouriteArticle(): Promise<void> {
    await expect(this.favouriteButton).toBeEnabled();

    await this.favouriteButton.click();

    await expect(this.favouriteButton).toHaveClass(
      /(?:^|\s)btn-primary(?:\s|$)/,
      {
        timeout: 15000,
      }
    );

    console.log('Article favourited successfully');
  }

  // Step 5: Unfavourite article
  async unfavouriteArticle(): Promise<void> {
    await expect(this.favouriteButton).toBeEnabled();

    await this.favouriteButton.click();

    await expect(this.favouriteButton).toHaveClass(
      /(?:^|\s)btn-outline-primary(?:\s|$)/,
      {
        timeout: 15000,
      }
    );

    console.log('Article unfavourited successfully');
  }

  // Step 6: Final validation
  async verifyFavouriteFlow(): Promise<void> {
    await expect(this.favouriteButton).toBeVisible();

    await expect(this.favouriteButton).toHaveClass(
      /(?:^|\s)btn-outline-primary(?:\s|$)/
    );

    console.log('B9 Favourite Article Validation: PASSED');
  }
}