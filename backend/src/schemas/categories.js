import z from 'zod';

const categoryScheme = z.object({
	name: z.string().min(1),
	slug: z.string().min(1),
});

export function validateCategoryScheme(input) {
	return categoryScheme.parse(input);
}

export function validatePartialCategory(input) {
	return categoryScheme.partial().parse(input);
}
