import { APIRequestContext } from '@playwright/test';

export class BooksApi {
  constructor(private api: APIRequestContext) {}

  async getAllBooks() {
    return this.api.get('/BookStore/v1/Books');
  }

  async getBookById(id: number) {
    return this.api.get(`/BookStore/v1/${id}`);
  }
}