import { test } from '@playwright/test';
import { InvalidLoginPage } from '../../src/pages/saucedemo/InvalidLoginPage';

test.describe('SauceDemo - C2 Invalid Login Validation', () => {

  test('@ui @negative C2_TC01 - Login with wrong password',
    async ({ page }) => {

      const loginPage = new InvalidLoginPage(page);

      console.log('Starting C2_TC01');

      await loginPage.navigate();

      await loginPage.login(
        'standard_user',
        'wrong_password'
      );

      await loginPage.verifyInvalidCredentials();

      console.log(
        'C2_TC01 PASSED: Wrong password rejected'
      );
    }
  );

  test('@ui @negative C2_TC02 - Login with invalid username',
    async ({ page }) => {

      const loginPage = new InvalidLoginPage(page);

      console.log('Starting C2_TC02');

      await loginPage.navigate();

      await loginPage.login(
        'invalid_user_12345',
        'secret_sauce'
      );

      await loginPage.verifyInvalidCredentials();

      console.log(
        'C2_TC02 PASSED: Invalid username rejected'
      );
    }
  );

  test('@ui @negative C2_TC03 - Empty username validation',
    async ({ page }) => {

      const loginPage = new InvalidLoginPage(page);

      console.log('Starting C2_TC03');

      await loginPage.navigate();

      await loginPage.login(
        '',
        'secret_sauce'
      );

      await loginPage.verifyUsernameRequired();

      console.log(
        'C2_TC03 PASSED: Username required validation'
      );
    }
  );

  test('@ui @negative C2_TC04 - Empty password validation',
    async ({ page }) => {

      const loginPage = new InvalidLoginPage(page);

      console.log('Starting C2_TC04');

      await loginPage.navigate();

      await loginPage.login(
        'standard_user',
        ''
      );

      await loginPage.verifyPasswordRequired();

      console.log(
        'C2_TC04 PASSED: Password required validation'
      );
    }
  );

  test('@ui @negative C2_TC05 - Locked-out user validation',
    async ({ page }) => {

      const loginPage = new InvalidLoginPage(page);

      console.log('Starting C2_TC05');

      await loginPage.navigate();

      await loginPage.login(
        'locked_out_user',
        'secret_sauce'
      );

      await loginPage.verifyLockedOutUser();

      console.log(
        'C2_TC05 PASSED: Locked-out user rejected'
      );
    }
  );

});