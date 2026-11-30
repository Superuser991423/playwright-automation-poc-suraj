import { test } from '@playwright/test';

import { RegisterPage } from '../../src/pages/conduit/RegisterPage';

import { ArticlePage } from '../../src/pages/conduit/ArticlePage';

import { EditArticlePage } from '../../src/pages/conduit/EditArticlePage';

test.describe('Conduit - B5 Edit Article', () => {

  test(
    '@ui @regression B5_TC01 - Edit existing article successfully',
    async ({ page }) => {

      // Initialize Page Objects
      const registerPage = new RegisterPage(page);

      const articlePage = new ArticlePage(page);

      const editArticlePage = new EditArticlePage(page);

      // Unique test data
      const uniqueId = `${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}`;

      const username = `qa-edit-${uniqueId}`;

      const email = `qa-edit-${uniqueId}@example.com`;

      const password = `Test@${uniqueId}Aa1`;

      // Original article
      const originalTitle =
        `Original Playwright Article ${uniqueId}`;

      const originalDescription =
        'Original article description';

      const originalBody =
        'This is the original article body created using Playwright.';

      const articleTag = 'playwright';

      // Updated article
      const updatedTitle =
        `Updated Playwright Article ${uniqueId}`;

      const updatedDescription =
        'Updated article description using automation';

      const updatedBody =
        'This article body has been updated successfully using Playwright and TypeScript.';

      console.log('Starting B5 Edit Article Test');

      // Precondition 1: Register new test user
      await registerPage.navigate();

      await registerPage.openRegistrationPage();

      await registerPage.fillRegistrationForm(
        username,
        email,
        password
      );

      await registerPage.submitRegistration();

      await registerPage.verifyRegistrationSuccess(username);

      console.log('B5 test user registered');

      // Precondition 2: Create an article
      await articlePage.openNewArticlePage();

      await articlePage.fillArticleDetails(
        originalTitle,
        originalDescription,
        originalBody,
        articleTag
      );

      await articlePage.publishArticle();

      await articlePage.verifyPublishedArticle(
        originalTitle,
        originalDescription,
        originalBody
      );

      console.log('Original article created');

      // Step 1: Open Edit Article page
      await editArticlePage.openEditArticlePage();

      // Step 2: Modify article details
      await editArticlePage.updateArticleDetails(
        updatedTitle,
        updatedDescription,
        updatedBody
      );

      // Step 3: Save changes
      await editArticlePage.saveUpdatedArticle();

      // Step 4: Verify updated article
      await editArticlePage.verifyUpdatedArticle(
        updatedTitle,
        updatedBody
      );

      console.log('B5_TC01 PASSED: Article edited successfully');
    }
  );

});
