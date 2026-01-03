export const bookSchema = {
    type: 'object',
    required: ['id', 'title', 'author', 'isbn'],
    properties: {
        id: { type: 'number' },
        title: { type: 'string' },
        author: { type: 'string' },
        isbn: { type: 'string' },
    },
    additionalProperties: false,
};