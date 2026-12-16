import z from 'zod';

const categorySchema = z.object({
	name: z.string().min(1),
	slug: z.string().min(1),
});

const CategoryQuery = z.object({
	name: z.string().trim().min(1).optional(),
	slug: z.string().trim().min(1).optional(),
});

export function validateCategorySchema(input) {
	return categorySchema.parse(input);
}

export function validatePartialCategory(input) {
	return categorySchema.partial().parse(input);
}

export function validateCategoryQuery(input) {
	return CategoryQuery.parse(input);
}
