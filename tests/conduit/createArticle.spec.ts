import { test } from '@playwright/test';

import { RegisterPage } from '../../src/pages/conduit/RegisterPage';

import { ArticlePage } from '../../src/pages/conduit/ArticlePage';

test.describe('Conduit - B4 Create Article', () => {

  test(
    '@ui @regression B4_TC01 - Create and publish a new article',
    async ({ page }) => {

      // Initialize Page Objects
      const registerPage = new RegisterPage(page);

      const articlePage = new ArticlePage(page);

      // Generate unique test data
      const uniqueId = `${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}`;

      const username = `qa-article-${uniqueId}`;

      const email = `qa-article-${uniqueId}@example.com`;

      const password = `Test@${uniqueId}Aa1`;

      // Article test data
      const articleTitle =
        `Playwright Automation Article ${uniqueId}`;

      const articleDescription =
        'This article is created using Playwright automation';

      const articleBody =
        'This is a test article created by Suraj using Playwright and TypeScript.';

      const articleTag = 'playwright';

      console.log('Starting B4 Create Article Test');

      // Precondition: Register a test user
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

      console.log('B4 test user registered successfully');

      // Step 1: Open New Article page
      await articlePage.openNewArticlePage();

      // Step 2: Enter article details
      await articlePage.fillArticleDetails(
        articleTitle,
        articleDescription,
        articleBody,
        articleTag
      );

      // Step 3: Publish article
      await articlePage.publishArticle();

      // Step 4: Verify published article
      await articlePage.verifyPublishedArticle(
        articleTitle,
        articleDescription,
        articleBody
      );

      console.log('B4_TC01 PASSED: Article created successfully');
    }
  );

});