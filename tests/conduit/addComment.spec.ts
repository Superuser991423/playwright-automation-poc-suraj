import { test } from '@playwright/test';

import { RegisterPage } from '../../src/pages/conduit/RegisterPage';

import { ArticlePage } from '../../src/pages/conduit/ArticlePage';

import { CommentPage } from '../../src/pages/conduit/CommentPage';

test.describe('Conduit - B7 Add Comment', () => {

  test(
    '@ui @regression B7_TC01 - Add comment to an article',
    async ({ page }) => {

      // Initialize Page Objects
      const registerPage = new RegisterPage(page);

      const articlePage = new ArticlePage(page);

      const commentPage = new CommentPage(page);

      // Unique test data
      const uniqueId = `${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}`;

      const username = `qa-comment-${uniqueId}`;

      const email = `qa-comment-${uniqueId}@example.com`;

      const password = `Test@${uniqueId}Aa1`;

      // Article data
      const articleTitle =
        `Comment Test Article ${uniqueId}`;

      const articleDescription =
        'Article created for comment automation';

      const articleBody =
        'This article is created to verify the comment functionality.';

      const articleTag = 'playwright';

      // Comment data
      const commentText =
        `This is an automated test comment ${uniqueId}`;

      console.log('Starting B7 Add Comment Test');

      // Precondition 1: Register test user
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

      console.log('B7 test user registered');

      // Precondition 2: Create article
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

      console.log('Article created for comment testing');

      // Step 1: Verify article page
      await commentPage.verifyArticlePage();

      // Step 2: Enter comment
      await commentPage.enterComment(commentText);

      // Step 3: Submit comment
      await commentPage.postComment();

      // Step 4: Verify comment
      await commentPage.verifyCommentPosted(commentText);

      console.log('B7_TC01 PASSED: Comment added successfully');
    }
  );

});