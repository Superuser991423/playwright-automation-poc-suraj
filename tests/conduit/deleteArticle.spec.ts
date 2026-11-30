import { test } from '@playwright/test';

import { RegisterPage } from '../../src/pages/conduit/RegisterPage';

import { ArticlePage } from '../../src/pages/conduit/ArticlePage';

import { DeleteArticlePage } from '../../src/pages/conduit/DeleteArticlePage';

test.describe('Conduit - B6 Delete Article', () => {

  test(
    '@ui @regression B6_TC01 - Delete existing article successfully',
    async ({ page }) => {

      // Initialize Page Objects
      const registerPage = new RegisterPage(page);

      const articlePage = new ArticlePage(page);

      const deleteArticlePage = new DeleteArticlePage(page);

      // Generate unique test data
      const uniqueId = `${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}`;

      const username = `qa-delete-${uniqueId}`;

      const email = `qa-delete-${uniqueId}@example.com`;

      const password = `Test@${uniqueId}Aa1`;

      // Article test data
      const articleTitle =
        `Delete Test Article ${uniqueId}`;

      const articleDescription =
        'Article created for delete automation testing';

      const articleBody =
        'This article will be deleted using Playwright automation.';

      const articleTag = 'playwright';

      console.log('Starting B6 Delete Article Test');

      // Precondition 1: Register a test user
      await registerPage.navigate();

      await registerPage.openRegistrationPage();

      await registerPage.fillRegistrationForm(
        username,
        email,
        password
      );

      await registerPage.submitRegistration();

      await registerPage.verifyRegistrationSuccess(
        username
      );

      console.log('B6 test user registered');

      // Precondition 2: Create an article
      await articlePage.openNewArticlePage();

      await articlePage.fillArticleDetails(
        articleTitle,
        articleDescription,
        articleBody,
        articleTag
      );

      await articlePage.publishArticle();

      await articlePage.verifyPublishedArticle(
        articleTitle,
        articleDescription,
        articleBody
      );

      console.log('Article created for deletion');

      // Step 1: Verify article exists
      await deleteArticlePage.verifyArticleBeforeDeletion(
        articleTitle
      );

      // Step 2: Delete article
      await deleteArticlePage.deleteArticle();

      // Step 3: Open user profile
      await deleteArticlePage.openUserProfile(
        username
      );

      // Step 4: Verify article is deleted
      await deleteArticlePage.verifyArticleDeleted(
        articleTitle
      );

      console.log('B6_TC01 PASSED: Article deleted successfully');
    }
  );

});