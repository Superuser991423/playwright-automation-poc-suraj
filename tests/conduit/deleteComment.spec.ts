import { test } from '@playwright/test';

import { RegisterPage } from '../../src/pages/conduit/RegisterPage';

import { ArticlePage } from '../../src/pages/conduit/ArticlePage';

import { CommentPage } from '../../src/pages/conduit/CommentPage';

import { DeleteCommentPage } from '../../src/pages/conduit/DeleteCommentPage';

test.describe('Conduit - B8 Delete Comment', () => {

  test(
    '@ui @regression B8_TC01 - Delete comment successfully',
    async ({ page }) => {

      // Initialize Page Objects
      const registerPage = new RegisterPage(page);

      const articlePage = new ArticlePage(page);

      const commentPage = new CommentPage(page);

      const deleteCommentPage = new DeleteCommentPage(page);

      // Generate unique test data
      const uniqueId = `${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}`;

      const username = `qa-deletecomment-${uniqueId}`;

      const email = `qa-deletecomment-${uniqueId}@example.com`;

      const password = `Test@${uniqueId}Aa1`;

      // Article test data
      const articleTitle =
        `Delete Comment Test Article ${uniqueId}`;

      const articleDescription =
        'Article created for delete comment testing';

      const articleBody =
        'This article is used to verify deletion of comments.';

      const articleTag = 'playwright';

      // Comment test data
      const commentText =
        `Comment to delete ${uniqueId}`;

      console.log('Starting B8 Delete Comment Test');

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

      console.log('B8 test user registered');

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

      console.log('Article created for comment deletion');

      // Precondition 3: Add comment
      await commentPage.verifyArticlePage();

      await commentPage.enterComment(commentText);

      await commentPage.postComment();

      await commentPage.verifyCommentPosted(
        commentText
      );

      console.log('Comment added successfully');

      // Step 1: Verify comment exists
      await deleteCommentPage.verifyCommentBeforeDeletion(
        commentText
      );

      // Step 2: Delete comment
      await deleteCommentPage.deleteComment(
        commentText
      );

      // Step 3: Verify comment deleted
      await deleteCommentPage.verifyCommentDeleted(
        commentText
      );

      console.log('B8_TC01 PASSED: Comment deleted successfully');
    }
  );

});