export const bookSchema = {
    type: 'object',
    // required: ['id', 'title', 'author', 'isbn'],
    properties: {
        // id: { type: 'number' },
        isbn: { type: 'string' },
        title: { type: 'string' },
        subtitle: { type: 'string' },
        author: { type: 'string' },
        publish_date: { type: 'string' },
        publisher: { type: 'string' },
        pages: { type: 'number' },
        description: { type: 'string' },
        website: { type: 'string' },
    },
    // additionalProperties: false,
};