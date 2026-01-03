import { test, expect } from '../fixtures/api.fixture';
import { createApiClient, createAuthenticatedApiClient } from '../../src/api/apiClient';
import { BooksApi } from '../../src/api/books.api';

test('Get all books', async () => {
  const api = await createApiClient();
  const booksApi = new BooksApi(api);

  const response = await booksApi.getAllBooks();
  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body).toHaveProperty('books');
  expect(Array.isArray(body.books)).toBe(true);
});

test('Get all books (authenticated)', async ({ booksApi }) => {
  const response = await booksApi.getAllBooks();
  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body).toHaveProperty('books');
  expect(Array.isArray(body.books)).toBe(true);
});