import z from 'zod';

const emailSchema = z.string().trim().toLowerCase().max(255).pipe(z.email());

const registerSchema = z.object({
	email: emailSchema,
	name: z.string().trim().min(2).max(100),
	password: z.string().min(8).max(72),
});

const loginSchema = z.object({
	email: emailSchema,
	password: z.string().min(1).max(72),
});

export function validateRegister(input) {
	return registerSchema.parse(input);
}

export function validateLogin(input) {
	return loginSchema.parse(input);
}
