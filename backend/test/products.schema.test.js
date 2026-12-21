import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { ZodError } from 'zod';
import {
	validatePartialProduct,
	validateProductQuery,
	validateProductSchema,
} from '#/schemas/products.js';

describe('Product schema validation', () => {
	it('rejects empty fields', () => {
		const input = {};
		assert.throws(() => validateProductSchema(input), ZodError);
	});
	it('rejects invalid field types', () => {
		const input = {
			name: 22,
			description: 23,
			price: 'Hello',
			stock: 'World',
			category_id: '!',
			image: 23,
		};
		assert.throws(() => validateProductSchema(input), ZodError);
	});

	it('rejects an empty partial update', () => {
		const input = {};
		assert.throws(() => validatePartialProduct(input), ZodError);
	});

	it('accepts a valid partial update', () => {
		const input = { name: 'testing' };
		const result = validatePartialProduct(input);
		assert.deepEqual(result, input);
	});

	it('rejects invalid numeric limits', () => {
		const input = {
			name: 'Test name',
			description: 'test description.',
			price: 70,
			stock: 1,
			category_id: 1,
			image: 'https://placehold.co/600x600/111111/ffffff?text=Test+Url',
		};

		assert.throws(
			() => validateProductSchema({ ...input, price: 0 }),
			ZodError,
		);
		assert.throws(
			() => validateProductSchema({ ...input, price: -10 }),
			ZodError,
		);
		assert.throws(
			() => validateProductSchema({ ...input, price: 100000000 }),
			ZodError,
		);

		// stock must be int and >= 0
		assert.throws(
			() => validateProductSchema({ ...input, stock: -1 }),
			ZodError,
		);
		assert.throws(
			() => validateProductSchema({ ...input, stock: 2.5 }),
			ZodError,
		);

		// category_id must be int
		assert.throws(
			() => validateProductSchema({ ...input, category_id: 0 }),
			ZodError,
		);
	});

	it('rejects empty name or description in query filters', () => {
		const input = {
			name: '',
			description: '',
		};
		assert.throws(() => validateProductQuery(input), ZodError);
	});

	it('returns undefined when stock query is an empty string', () => {
		const result = validateProductQuery({ stock: '' });

		assert.strictEqual(result.stock, undefined);
	});

	it('coerces numeric string query filters to numbers', () => {
		const input = {
			price: '74.99',
			stock: '25',
			category_id: '1',
		};
		const result = validateProductQuery(input);

		assert.deepEqual(result, {
			price: 74.99,
			stock: 25,
			category_id: 1,
		});
	});

	it('accepts a valid product and trims string fields', () => {
		const input = {
			name: '   Test name    ',
			description: '    test description.    ',
			price: 74.99,
			stock: 25,
			category_id: 1,
			image: '   https://placehold.co/600x600/111111/ffffff?text=Test+Url   ',
		};
		const result = validateProductSchema(input);
		assert.deepEqual(result, {
			name: 'Test name',
			description: 'test description.',
			price: 74.99,
			stock: 25,
			category_id: 1,
			image: 'https://placehold.co/600x600/111111/ffffff?text=Test+Url',
		});
	});
});
