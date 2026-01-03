import { test, expect } from '../fixtures/api.fixture';
import { createApiClient, createAuthenticatedApiClient } from '../../src/api/apiClient';
import { BooksApi } from '../../src/api/books.api';
import { validateSchema } from '../../src/utils/schemaValidator';
import { getBooksSchema } from '../../src/schemas/books/getBooks.schema';

test.only('Get all books - schema validation', async ({ booksApi }) => {
  const response = await booksApi.getAllBooks();
  expect(response.status()).toBe(200);

  const body = await response.json();

  validateSchema(getBooksSchema, body);

  expect(body.books.length).toBeGreaterThan(0);
});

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