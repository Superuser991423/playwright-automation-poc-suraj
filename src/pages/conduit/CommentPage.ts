import { Page, Locator, expect } from '@playwright/test';

export class CommentPage {
  readonly page: Page;

  // Comment form
  readonly commentInput: Locator;
  readonly postCommentButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Comment textbox
    this.commentInput = page.getByPlaceholder(
      'Write a comment...'
    );

    // Post Comment button
    this.postCommentButton = page.getByRole('button', {
      name: 'Post Comment',
    });
  }

  // Step 1: Verify article details page
  async verifyArticlePage(): Promise<void> {
    await expect(this.page).toHaveURL(/\/article\//);

    await expect(this.commentInput).toBeVisible({
      timeout: 15000,
    });

    await expect(this.postCommentButton).toBeVisible();

    console.log('Article comment section opened');
  }

  // Step 2: Enter comment
  async enterComment(comment: string): Promise<void> {
    await this.commentInput.fill(comment);

    await expect(this.commentInput).toHaveValue(comment);

    console.log('Comment entered:', comment);
  }

  // Step 3: Submit comment
  async postComment(): Promise<void> {
    await expect(this.postCommentButton).toBeEnabled();

    await this.postCommentButton.click();

    console.log('Post Comment button clicked');
  }

  // Step 4: Verify posted comment
  async verifyCommentPosted(
    comment: string
  ): Promise<void> {
    const postedComment = this.page.getByText(
      comment,
      {
        exact: true,
      }
    );

    await expect(postedComment).toBeVisible({
      timeout: 15000,
    });

    // Comment form should be cleared after posting
    await expect(this.commentInput).toHaveValue('');

    console.log('Posted comment verified:', comment);

    console.log('B7 Add Comment Validation: PASSED');
  }
}