import { Ajv } from 'ajv';
export const isLink = new Ajv().compile({
    type: 'object',
    required: ['title', 'url'],
    additionalProperties: false,
    properties: {
        title: { type: 'string', minLength: 3, maxLength: 80 },
        url: { type: 'string' }
}
});
