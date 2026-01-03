import { bookSchema } from './book.schema';

export const getBooksSchema = {
    type: 'object',
    required: ['books'],
    properties: {
        books: {
            type: 'array',
            items: bookSchema,
        }
    },
    additionalProperties: false,
};