import z from 'zod';

const productSchema = z.object({
	name: z.string().trim().min(1).max(255),
	description: z.string().trim().min(1),
	price: z.number().positive().max(99999999.99),
	stock: z.number().int().min(0),
	category_id: z.number().int().positive(),
	image: z.string().trim().min(1),
});

const partialProductSchema = productSchema
	.partial()
	.refine((data) => Object.keys(data).length > 0, {
		error: 'At least one field must be provided',
	});

const productQuery = z.object({
	name: z.string().trim().min(1).max(255).optional(),
	description: z.string().trim().min(1).optional(),
	price: z.preprocess(
		(val) => (val === '' ? undefined : val),
		z.coerce.number().positive().max(99999999.99).optional(),
	),
	stock: z.preprocess(
		(val) => (val === '' ? undefined : val),
		z.coerce.number().int().min(0).optional(),
	),
	category_id: z.preprocess(
		(val) => (val === '' ? undefined : val),
		z.coerce.number().int().positive().optional(),
	),
	page: z.preprocess(
		(val) => (val === '' ? undefined : val),
		z.coerce.number().int().min(1).default(1),
	),
	limit: z.preprocess(
		(val) => (val === '' ? undefined : val),
		z.coerce.number().int().min(1).max(25).default(10),
	),
});

export function validateProductSchema(input) {
	return productSchema.parse(input);
}

export function validatePartialProduct(input) {
	return partialProductSchema.parse(input);
}

export function validateProductQuery(input) {
	return productQuery.parse(input);
}
