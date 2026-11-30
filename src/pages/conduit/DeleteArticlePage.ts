import { Page, Locator, expect } from '@playwright/test';

export class DeleteArticlePage {
  readonly page: Page;

  readonly deleteArticleButton: Locator;
  readonly articleTitle: Locator;
  readonly profileArticles: Locator;

  constructor(page: Page) {
    this.page = page;

    // Delete Article button on article details page
    this.deleteArticleButton = page.getByRole('button', {
      name: /Delete Article/i,
    }).first();

    // Article title
    this.articleTitle = page.getByRole('heading', {
      level: 1,
    });

    // Article titles displayed in a user's profile
    this.profileArticles = page.locator('.article-preview h1');
  }

  // Step 1: Verify article exists before deletion
  async verifyArticleBeforeDeletion(
    title: string
  ): Promise<void> {
    await expect(this.page).toHaveURL(/\/article\//);

    await expect(this.articleTitle).toHaveText(title, {
      timeout: 15000,
    });

    await expect(this.deleteArticleButton).toBeVisible();

    console.log('Article verified before deletion:', title);
  }

  // Step 2: Delete article
  async deleteArticle(): Promise<void> {
    await expect(this.deleteArticleButton).toBeEnabled();

    await this.deleteArticleButton.click();

    // After deletion, the application should leave the article page
    await expect(this.page).not.toHaveURL(/\/article\//, {
      timeout: 20000,
    });

    console.log('Delete Article button clicked');
    console.log('Navigated away from deleted article');
  }

  // Step 3: Open user's profile
  async openUserProfile(
    username: string
  ): Promise<void> {
    const baseUrl = process.env.CONDUIT_BASE_URL;

    if (!baseUrl) {
      throw new Error(
        'CONDUIT_BASE_URL is missing from .env'
      );
    }

    const profileUrl =
      `${baseUrl.replace(/\/$/, '')}/profile/${encodeURIComponent(username)}`;

    await this.page.goto(profileUrl);

    await expect(this.page).toHaveURL(
      /\/profile\//,
      {
        timeout: 15000,
      }
    );

    await expect(
      this.page.getByText(username, { exact: true }).first()
    ).toBeVisible();

    console.log('User profile opened:', username);
  }

  // Step 4: Verify article no longer appears in profile
  async verifyArticleDeleted(
    title: string
  ): Promise<void> {
    await expect(
      this.profileArticles.filter({
        hasText: title,
      })
    ).toHaveCount(0, {
      timeout: 15000,
    });

    console.log('Deleted article not found in profile');

    console.log('B6 Delete Article Validation: PASSED');
  }
}