import {
  test,
  expect,
} from '../../src/fixtures/restfulBooker.fixture';

test.describe('Restful Booker - D1 Authentication', () => {

  test(
    '@api @smoke D1_TC01 - Generate authentication token using reusable fixture',
    async ({ authToken }) => {

      console.log('Starting D1 Authentication Test');

      expect(authToken).toBeDefined();

      expect(typeof authToken).toBe('string');

      expect(authToken.trim().length).toBeGreaterThan(0);

      console.log(
        'D1_TC01 PASSED: Authentication token generated successfully'
      );
    }
  );

});