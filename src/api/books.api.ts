import { APIRequestContext } from '@playwright/test';

export class BooksApi {
  constructor(private api: APIRequestContext) {}

  async getAllBooks() {
    return this.api.get('/books');
  }

  async getBookById(id: number) {
    return this.api.get(`/books/${id}`);
  }
}