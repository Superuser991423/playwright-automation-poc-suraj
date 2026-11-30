import { Page, Locator, expect } from '@playwright/test';

export class EditArticlePage {
  readonly page: Page;

  // Article detail page
  readonly editArticleLink: Locator;

  // Editor fields
  readonly titleInput: Locator;
  readonly descriptionInput: Locator;
  readonly bodyInput: Locator;
  readonly updateButton: Locator;

  // Published article
  readonly publishedTitle: Locator;

  constructor(page: Page) {
    this.page = page;

    // Edit Article link
    this.editArticleLink = page.getByRole('link', {
      name: /Edit Article/i,
    }).first();

    // Editor fields
    this.titleInput = page.getByPlaceholder('Article Title');

    this.descriptionInput = page.getByPlaceholder(
      "What's this article about?"
    );

    this.bodyInput = page.getByPlaceholder(
      'Write your article (in markdown)'
    );

    // Conduit may use either button label
    this.updateButton = page.getByRole('button', {
      name: /^(Publish Article|Update Article)$/i,
    });

    // Published article heading
    this.publishedTitle = page.getByRole('heading', {
      level: 1,
    });
  }

  // Step 1: Open article editor
  async openEditArticlePage(): Promise<void> {
    await expect(this.editArticleLink).toBeVisible({
      timeout: 15000,
    });

    await this.editArticleLink.click();

    await expect(this.page).toHaveURL(/\/editor\//);

    await expect(this.titleInput).toBeVisible({
      timeout: 10000,
    });

    await expect(this.descriptionInput).toBeVisible();

    await expect(this.bodyInput).toBeVisible();

    console.log('Edit Article page opened');
  }

  // Step 2: Update article details
  async updateArticleDetails(
    title: string,
    description: string,
    body: string
  ): Promise<void> {
    await this.titleInput.fill(title);

    await this.descriptionInput.fill(description);

    await this.bodyInput.fill(body);

    // Verify updated form values
    await expect(this.titleInput).toHaveValue(title);

    await expect(this.descriptionInput).toHaveValue(
      description
    );

    await expect(this.bodyInput).toHaveValue(body);

    console.log('Updated article details entered');
    console.log('Updated Article Title:', title);
  }

  // Step 3: Save updated article
  async saveUpdatedArticle(): Promise<void> {
    await expect(this.updateButton).toBeEnabled();

    await this.updateButton.click();

    await expect(this.page).toHaveURL(/\/article\//, {
      timeout: 20000,
    });

    console.log('Updated article saved');
  }

  // Step 4: Verify updated article
  async verifyUpdatedArticle(
    title: string,
    body: string
  ): Promise<void> {
    await expect(this.publishedTitle).toHaveText(title, {
      timeout: 15000,
    });

    await expect(
      this.page.getByText(body, {
        exact: true,
      })
    ).toBeVisible({
      timeout: 10000,
    });

    console.log('Updated article title verified');
    console.log('Updated article body verified');

    console.log('B5 Edit Article Validation: PASSED');
  }
}