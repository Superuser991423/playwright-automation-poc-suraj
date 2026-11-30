import { Page, Locator, expect } from '@playwright/test';

export class FollowPage {
  readonly page: Page;

  // Navigation
  readonly homeLink: Locator;
  readonly globalFeed: Locator;

  // Article and author
  readonly firstArticle: Locator;
  readonly authorLink: Locator;

  // User profile
  readonly profileHeading: Locator;
  readonly followButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Home link
    this.homeLink = page.getByRole('link', {
      name: 'Home',
      exact: true,
    });

    // Global Feed
    this.globalFeed = page.getByText(
      'Global Feed',
      {
        exact: true,
      }
    );

    // First available article
    this.firstArticle = page.locator(
      '.article-preview'
    ).first();

    // Author link inside article
    this.authorLink = this.firstArticle.locator(
      '.author'
    ).first();

    // Profile heading
    this.profileHeading = page.locator(
      '.user-info h4'
    );

    // Follow/Unfollow button in user profile
    this.followButton = page.locator(
      '.user-info button'
    ).first();
  }

  // Step 1: Open Global Feed
  async openGlobalFeed(): Promise<void> {
    await expect(this.homeLink).toBeVisible({
      timeout: 15000,
    });

    await this.homeLink.click();

    await expect(this.globalFeed).toBeVisible({
      timeout: 15000,
    });

    await this.globalFeed.click();

    await expect(this.firstArticle).toBeVisible({
      timeout: 15000,
    });

    console.log('Global Feed opened');
  }

  // Step 2: Open author profile
  async openAuthorProfile(): Promise<string> {
    await expect(this.authorLink).toBeVisible({
      timeout: 15000,
    });

    const authorName =
      (await this.authorLink.innerText()).trim();

    await this.authorLink.click();

    await expect(this.page).toHaveURL(/\/profile\//, {
      timeout: 15000,
    });

    await expect(this.profileHeading).toBeVisible({
      timeout: 15000,
    });

    await expect(this.profileHeading).toHaveText(authorName);

    console.log('Author profile opened:', authorName);

    return authorName;
  }

  // Step 3: Verify initial Follow state
  async verifyInitialFollowState(): Promise<void> {
    await expect(this.followButton).toBeVisible({
      timeout: 15000,
    });

    await expect(this.followButton).toContainText(
      /\bFollow\b/i
    );

    console.log('Initial Follow state verified');
  }

  // Step 4: Follow user
  async followUser(): Promise<void> {
    await expect(this.followButton).toBeEnabled();

    await this.followButton.click();

    await expect(this.followButton).toContainText(
      /\bUnfollow\b/i,
      {
        timeout: 15000,
      }
    );

    console.log('User followed successfully');
  }

  // Step 5: Unfollow user
  async unfollowUser(): Promise<void> {
    await expect(this.followButton).toBeEnabled();

    await this.followButton.click();

    await expect(this.followButton).toContainText(
      /\bFollow\b/i,
      {
        timeout: 15000,
      }
    );

    console.log('User unfollowed successfully');
  }

  // Step 6: Final verification
  async verifyFollowFlow(): Promise<void> {
    await expect(this.followButton).toBeVisible();

    await expect(this.followButton).toContainText(
      /\bFollow\b/i
    );

    console.log('B10 Follow User Validation: PASSED');
  }
}