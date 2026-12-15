import z from 'zod';

export const productSchema = z.object({
	name: z.string().trim().min(1),
	description: z.string().trim().min(1),
	price: z.number().positive(),
	stock: z.number().int().min(0),
	category_id: z.number().int().positive(),
	image: z.string().trim().min(1),
});

export function validateProductSchema(input) {
	return productSchema.parse(input);
}

export function validatePartialProduct(input) {
	return productSchema.partial().parse(input);
}
