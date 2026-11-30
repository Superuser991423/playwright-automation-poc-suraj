import { test } from '@playwright/test';

import { RegisterPage } from '../../src/pages/conduit/RegisterPage';

import { FollowPage } from '../../src/pages/conduit/FollowPage';

test.describe('Conduit - B10 Follow User', () => {

  test(
    '@ui @regression B10_TC01 - Follow and unfollow user',
    async ({ page }) => {

      // Initialize Page Objects
      const registerPage = new RegisterPage(page);

      const followPage = new FollowPage(page);

      // Generate unique test data
      const uniqueId = `${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}`;

      const username = `qa-follow-${uniqueId}`;

      const email = `qa-follow-${uniqueId}@example.com`;

      const password = `Test@${uniqueId}Aa1`;

      console.log('Starting B10 Follow User Test');

      // ---------------------------------
      // Precondition: Register test user
      // ---------------------------------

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

      console.log('B10 test user registered');

      // ---------------------------------
      // Step 1: Open Global Feed
      // ---------------------------------

      await followPage.openGlobalFeed();

      // ---------------------------------
      // Step 2: Open author profile
      // ---------------------------------

      const authorName =
        await followPage.openAuthorProfile();

      console.log('Selected Author:', authorName);

      // ---------------------------------
      // Step 3: Verify initial Follow state
      // ---------------------------------

      await followPage.verifyInitialFollowState();

      // ---------------------------------
      // Step 4: Follow author
      // ---------------------------------

      await followPage.followUser();

      // ---------------------------------
      // Step 5: Unfollow author
      // ---------------------------------

      await followPage.unfollowUser();

      // ---------------------------------
      // Step 6: Verify final state
      // ---------------------------------

      await followPage.verifyFollowFlow();

      console.log(
        'B10_TC01 PASSED: Follow and unfollow successful'
      );
    }
  );

});