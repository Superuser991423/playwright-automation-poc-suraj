import { test } from '@playwright/test';

import { RegisterPage } from '../../src/pages/conduit/RegisterPage';

import { FavouritePage } from '../../src/pages/conduit/FavouritePage';

test.describe('Conduit - B9 Favourite Article', () => {

  test(
    '@ui @regression B9_TC01 - Favourite and unfavourite article',
    async ({ page }) => {

      // Initialize Page Objects
      const registerPage = new RegisterPage(page);

      const favouritePage = new FavouritePage(page);

      // Generate unique test data
      const uniqueId = `${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}`;

      const username = `qa-favourite-${uniqueId}`;

      const email = `qa-favourite-${uniqueId}@example.com`;

      const password = `Test@${uniqueId}Aa1`;

      console.log('Starting B9 Favourite Article Test');

      // ----------------------------------------
      // Precondition: Register new test user
      // ----------------------------------------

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

      console.log('B9 test user registered');

      // ----------------------------------------
      // Step 1: Open Global Feed
      // ----------------------------------------

      await favouritePage.openGlobalFeed();

      // ----------------------------------------
      // Step 2: Verify article available
      // ----------------------------------------

      await favouritePage.verifyArticleAvailable();

      // ----------------------------------------
      // Step 3: Verify initial state
      // ----------------------------------------

      await favouritePage.verifyInitialState();

      // ----------------------------------------
      // Step 4: Favourite article
      // ----------------------------------------

      await favouritePage.favouriteArticle();

      // ----------------------------------------
      // Step 5: Unfavourite article
      // ----------------------------------------

      await favouritePage.unfavouriteArticle();

      // ----------------------------------------
      // Step 6: Verify final state
      // ----------------------------------------

      await favouritePage.verifyFavouriteFlow();

      console.log(
        'B9_TC01 PASSED: Favourite and unfavourite successful'
      );
    }
  );

});