import z from 'zod';

export const productScheme = z.object({
	name: z.string().trim().min(1),
	description: z.string().trim().min(1),
	price: z.number().positive(),
	stock: z.number().int().min(0),
	category_id: z.number().int().positive(),
	image: z.string().trim().min(1),
});

export function validateProductScheme(input) {
	return productScheme.parse(input);
}

export function validatePartialProduct(input) {
	return productScheme.partial().parse(input);
}
