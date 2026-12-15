import z from 'zod';

const categorySchema = z.object({
	name: z.string().min(1),
	slug: z.string().min(1),
});

export function validateCategorySchema(input) {
	return categorySchema.parse(input);
}

export function validatePartialCategory(input) {
	return categorySchema.partial().parse(input);
}
