import { test as base, request, APIRequestContext } from '@playwright/test';
import { AuthApi } from '../../src/api/auth.api';
import { env } from '../../src/utils/env';
import { BooksApi } from '../../src/api/books.api';

type ApiFixtures = {
  api: APIRequestContext;
  booksApi: BooksApi;
};

export const test = base.extend<ApiFixtures>({
  api: [
    async ({}, use) => {
      // Create unauthenticated client
      const apiContext = await request.newContext({
        baseURL: env.baseUrl,
        extraHTTPHeaders: {
          'Content-Type': 'application/json',
        },
      });

      // Authenticate
      const authApi = new AuthApi(apiContext);
      const token = await authApi.login();

      // Create authenticated client
      const authenticatedApi = await request.newContext({
        baseURL: env.baseUrl,
        extraHTTPHeaders: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      await use(authenticatedApi);
      await authenticatedApi.dispose();
    },
    { auto: true }, // 🔥 AUTO FIXTURE
  ],

  booksApi: async ({ api }, use) => {
    await use(new BooksApi(api));
  },
});

export { expect } from '@playwright/test';