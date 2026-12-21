import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { ZodError } from 'zod';
import {
	validateCategoryQuery,
	validateCategorySchema,
	validatePartialCategory,
} from '#/schemas/categories.js';

describe('Category schema validation', () => {
	it('rejects missing required fields', () => {
		assert.throws(() => validateCategorySchema({}), ZodError);
	});

	it('rejects empty name or name longer than 100 chars', () => {
		const input1 = { name: '   ', slug: 'valid-slug' };
		const input2 = { name: 'a'.repeat(101), slug: 'valid-slug' };
		assert.throws(() => validateCategorySchema(input1), ZodError);
		assert.throws(() => validateCategorySchema(input2), ZodError);
	});

	it('rejects invalid slug format (spaces or symbols)', () => {
		const input = { name: 'Proteins', slug: 'Slug with spaces!' };
		assert.throws(() => validateCategorySchema(input), ZodError);
	});

	it('rejects non-string values', () => {
		const input = { name: 33, slug: 50 };
		assert.throws(() => validateCategorySchema(input), ZodError);
	});

	it('accepts a valid partial update', () => {
		const input = { name: 'Updated' };
		const result = validatePartialCategory(input);
		assert.deepEqual(result, input);
	});

	it('rejects an empty partial update', () => {
		const input = {};
		assert.throws(() => validatePartialCategory(input), ZodError);
	});

	it('accepts a valid category and normalizes whitespace and case', () => {
		const input = { name: '  Proteins  ', slug: ' Pre-Workouts ' };

		const result = validateCategorySchema(input);

		assert.deepEqual(result, {
			name: 'Proteins',
			slug: 'pre-workouts',
		});
	});

	it('accepts an empty query and trims query filters', () => {
		assert.deepEqual(validateCategoryQuery({}), {});
		assert.deepEqual(validateCategoryQuery({ name: '  Pro  ' }), {
			name: 'Pro',
		});
	});

	it('rejects empty query filters', () => {
		const input = { name: '  ' };
		assert.throws(() => validateCategoryQuery(input), ZodError);
	});
});
