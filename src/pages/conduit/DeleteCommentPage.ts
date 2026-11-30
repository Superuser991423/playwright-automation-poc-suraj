import { Page, Locator, expect } from '@playwright/test';

export class DeleteCommentPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Locate the card containing the exact comment
  private commentCard(comment: string): Locator {
    return this.page.locator('.card').filter({
      has: this.page.getByText(comment, {
        exact: true,
      }),
    });
  }

  // Step 1: Verify comment exists
  async verifyCommentBeforeDeletion(
    comment: string
  ): Promise<void> {
    const card = this.commentCard(comment);

    await expect(card).toBeVisible({
      timeout: 15000,
    });

    await expect(
      card.getByText(comment, {
        exact: true,
      })
    ).toBeVisible();

    console.log('Comment verified before deletion:', comment);
  }

  // Step 2: Delete the specified comment
  async deleteComment(
    comment: string
  ): Promise<void> {
    const card = this.commentCard(comment);

    // Conduit uses a trash icon for comment deletion
    const deleteIcon = card.locator(
      '.mod-options .ion-trash-a'
    );

    await expect(deleteIcon).toBeVisible({
      timeout: 10000,
    });

    await deleteIcon.click();

    console.log('Delete Comment icon clicked');
  }

  // Step 3: Verify comment removed
  async verifyCommentDeleted(
    comment: string
  ): Promise<void> {
    await expect(
      this.commentCard(comment)
    ).toHaveCount(0, {
      timeout: 15000,
    });

    console.log('Deleted comment no longer visible');

    console.log('B8 Delete Comment Validation: PASSED');
  }
}