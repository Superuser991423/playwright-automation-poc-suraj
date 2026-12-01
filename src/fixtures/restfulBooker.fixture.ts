import {
  test as base,
  expect,
} from '@playwright/test';

import { RestfulBookerApi } from '../api/RestfulBookerApi';

type BookerFixtures = {
  bookerApi: RestfulBookerApi;
  authToken: string;
};

export const test = base.extend<BookerFixtures>({

  // Reusable API client
  bookerApi: async ({ request }, use) => {
    const baseUrl = process.env.BOOKER_API_URL;

    if (!baseUrl) {
      throw new Error(
        'BOOKER_API_URL is missing from .env'
      );
    }

    const bookerApi = new RestfulBookerApi(
      request,
      baseUrl
    );

    await use(bookerApi);
  },

  // Reusable authentication token
  authToken: async ({ bookerApi }, use) => {
    const username = process.env.BOOKER_USERNAME;
    const password = process.env.BOOKER_PASSWORD;

    if (!username || !password) {
      throw new Error(
        'BOOKER_USERNAME or BOOKER_PASSWORD is missing from .env'
      );
    }

    const token = await bookerApi.createToken(
      username,
      password
    );

    expect(token.length).toBeGreaterThan(0);

    await use(token);
  },

});

export { expect };