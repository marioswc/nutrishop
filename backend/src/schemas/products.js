import z from 'zod';

const productSchema = z.object({
	name: z.string().trim().min(1),
	description: z.string().trim().min(1),
	price: z.number().positive(),
	stock: z.number().int().min(0),
	category_id: z.number().int().positive(),
	image: z.string().trim().min(1),
});

const productQuery = z.object({
	name: z.string().trim().min(1).optional(),
	description: z.string().trim().min(1).optional(),
	price: z.coerce.number().positive().optional(),
	stock: z.coerce.number().int().min(0).optional(),
	category_id: z.coerce.number().int().positive().optional(),
});

export function validateProductSchema(input) {
	return productSchema.parse(input);
}

export function validatePartialProduct(input) {
	return productSchema.partial().parse(input);
}

export function validateProductQuery(input) {
	return productQuery.parse(input);
}
