import z from 'zod';

const categorySchema = z.object({
	name: z.string().trim().min(1).max(100),
	slug: z
		.string()
		.trim()
		.toLowerCase()
		.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
		.min(1)
		.max(100),
});

const partialCategorySchema = categorySchema
	.partial()
	.refine((data) => Object.keys(data).length > 0, {
		error: 'At least one field must be provided',
	});

const CategoryQuery = z.object({
	name: z.string().trim().min(1).max(100).optional(),
	slug: z.string().trim().min(1).max(100).optional(),
});

export function validateCategorySchema(input) {
	return categorySchema.parse(input);
}

export function validatePartialCategory(input) {
	return partialCategorySchema.parse(input);
}

export function validateCategoryQuery(input) {
	return CategoryQuery.parse(input);
}
