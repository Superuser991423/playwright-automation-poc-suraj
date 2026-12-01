import { test, expect } from '@playwright/test';

import { LoginPage } from '../../../src/pages/saucedemo/LoginPage';

import {
  ProblemUserPage,
  ProductSnapshot,
} from '../../../src/pages/saucedemo/ProblemUserPage';

test.describe('SauceDemo POC - C3 Problem User Investigation', () => {

  test(
    '@ui @poc C3 - Identify and document problem user behavior',
    async ({ browser }, testInfo) => {

      console.log('Starting POC C3 Problem User Investigation');

      const standardContext = await browser.newContext();
      const problemContext = await browser.newContext();

      const standardPage = await standardContext.newPage();
      const problemPage = await problemContext.newPage();

      try {
        // Baseline: standard user
        const standardLogin = new LoginPage(standardPage);
        const standardInventory = new ProblemUserPage(standardPage);

        await standardLogin.navigate();

        await standardLogin.login(
          'standard_user',
          'secret_sauce'
        );

        await standardLogin.verifyLoginSuccess();

        const standardProducts =
          await standardInventory.captureProductDetails();

        console.log('Standard user product data captured');

        // Test user: problem_user
        const problemLogin = new LoginPage(problemPage);
        const problemInventory = new ProblemUserPage(problemPage);

        await problemLogin.navigate();

        await problemLogin.login(
          'problem_user',
          'secret_sauce'
        );

        await problemLogin.verifyLoginSuccess();

        const problemProducts =
          await problemInventory.captureProductDetails();

        console.log('Problem user product data captured');

        // Compare results
        const differences: string[] = [];

        const standardByName = new Map<string, ProductSnapshot>();

        for (const product of standardProducts) {
          standardByName.set(product.name, product);
        }

        for (const actual of problemProducts) {
          const expected = standardByName.get(actual.name);

          if (!expected) {
            differences.push(
              `Unexpected product: ${actual.name}`
            );
            continue;
          }

          if (expected.price !== actual.price) {
            differences.push(
              `${actual.name}: price mismatch. ` +
              `Expected ${expected.price}, actual ${actual.price}`
            );
          }

          if (expected.imageSource !== actual.imageSource) {
            differences.push(
              `${actual.name}: image mismatch. ` +
              `Expected ${expected.imageSource}, ` +
              `actual ${actual.imageSource}`
            );
          }
        }

        for (const expected of standardProducts) {
          if (!problemProducts.some(
            product => product.name === expected.name
          )) {
            differences.push(
              `Missing product: ${expected.name}`
            );
          }
        }

        console.log('Total differences found:', differences.length);

        for (const difference of differences) {
          console.log('OBSERVED DIFFERENCE:', difference);
        }

        // Attach investigation results to Playwright report
        const report = {
          scenario: 'C3 - Problem User Investigation',
          expectedUser: 'standard_user',
          actualUser: 'problem_user',
          standardProducts,
          problemProducts,
          differences,
        };

        await testInfo.attach('C3 Investigation Results', {
          body: Buffer.from(JSON.stringify(report, null, 2)),
          contentType: 'application/json',
        });

        await testInfo.attach('Standard User Screenshot', {
          body: await standardPage.screenshot({
            fullPage: true,
          }),
          contentType: 'image/png',
        });

        await testInfo.attach('Problem User Screenshot', {
          body: await problemPage.screenshot({
            fullPage: true,
          }),
          contentType: 'image/png',
        });

        expect(standardProducts).toHaveLength(6);
        expect(problemProducts).toHaveLength(6);

        console.log(
          'POC_C3 COMPLETED: Product comparison evidence captured'
        );
      } finally {
        await standardContext.close();
        await problemContext.close();
      }
    }
  );

});