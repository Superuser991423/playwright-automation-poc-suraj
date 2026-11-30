import { Page, Locator, expect } from '@playwright/test';

export class ArticlePage {
  readonly page: Page;

  // Navigation
  readonly newArticleLink: Locator;

  // Article editor
  readonly titleInput: Locator;
  readonly descriptionInput: Locator;
  readonly bodyInput: Locator;
  readonly tagsInput: Locator;
  readonly publishButton: Locator;

  // Published article
  readonly publishedTitle: Locator;

  constructor(page: Page) {
    this.page = page;

    // New Article navigation
    this.newArticleLink = page.getByRole('link', {
      name: 'New Article',
    });

    // Article title
    this.titleInput = page.getByPlaceholder(
      'Article Title'
    );

    // Article description
    this.descriptionInput = page.getByPlaceholder(
      "What's this article about?"
    );

    // Article body
    this.bodyInput = page.getByPlaceholder(
      'Write your article (in markdown)'
    );

    // Article tags
    this.tagsInput = page.getByPlaceholder(
      'Enter tags'
    );

    // Publish Article button
    this.publishButton = page.getByRole('button', {
      name: 'Publish Article',
    });

    // Published article title
    this.publishedTitle = page.getByRole('heading', {
      level: 1,
    });
  }

  // Step 1: Open New Article page
  async openNewArticlePage(): Promise<void> {
    await expect(this.newArticleLink).toBeVisible({
      timeout: 15000,
    });

    await this.newArticleLink.click();

    await expect(this.page).toHaveURL(/editor/);

    await expect(this.titleInput).toBeVisible({
      timeout: 10000,
    });

    await expect(this.descriptionInput).toBeVisible();

    await expect(this.bodyInput).toBeVisible();

    await expect(this.tagsInput).toBeVisible();

    console.log('New Article page opened');
  }

  // Step 2: Enter article details
  async fillArticleDetails(
    title: string,
    description: string,
    body: string,
    tag: string
  ): Promise<void> {
    await this.titleInput.fill(title);

    await this.descriptionInput.fill(description);

    await this.bodyInput.fill(body);

    await this.tagsInput.fill(tag);

    await this.tagsInput.press('Enter');

    // Verify entered article details
    await expect(this.titleInput).toHaveValue(title);

    await expect(this.descriptionInput).toHaveValue(
      description
    );

    await expect(this.bodyInput).toHaveValue(body);

    console.log('Article details entered');

    console.log('Article Title:', title);

    console.log('Article Description:', description);

    console.log('Article Tag:', tag);
  }

  // Step 3: Publish article
  async publishArticle(): Promise<void> {
    await expect(this.publishButton).toBeEnabled();

    await this.publishButton.click();

    // Verify navigation to article details page
    await expect(this.page).toHaveURL(/\/article\//, {
      timeout: 20000,
    });

    console.log('Article published');
  }

  // Step 4: Verify published article
  async verifyPublishedArticle(
    title: string,
    _description: string,
    body: string
  ): Promise<void> {
    // Verify article title
    await expect(this.publishedTitle).toHaveText(title, {
      timeout: 15000,
    });

    console.log('Published article title verified');

    // Verify article body
    await expect(
      this.page.getByText(body, {
        exact: true,
      })
    ).toBeVisible({
      timeout: 10000,
    });

    console.log('Published article body verified');

    // Verify article tag
    await expect(
      this.page.getByText('playwright', {
        exact: true,
      })
    ).toBeVisible({
      timeout: 10000,
    });

    console.log('Published article tag verified');

    // Verify article management controls
    await expect(
      this.page.getByRole('link', {
        name: /Edit Article/i,
      }).first()
    ).toBeVisible();

    await expect(
      this.page.getByRole('button', {
        name: /Delete Article/i,
      }).first()
    ).toBeVisible();

    console.log('Article management controls verified');

    console.log('B4 Create Article Validation: PASSED');
  }
}