import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { ZodError } from 'zod';
import { validateLogin, validateRegister } from '#/schemas/auth.js';

describe('Auth schema validation', () => {
	const testUser = {
		name: 'John Doe',
		email: 'johndoe@example.com',
		password: 'secret-password-test',
	};

	it('rejects missing required fields in register', () => {
		const input = { name: '', email: '', password: '' };
		assert.throws(() => validateRegister(input), ZodError);
	});

	it('preserves spaces in password (does not trim) in register', () => {
		const input = { ...testUser, password: '  secret-password-test ' };
		const result = validateRegister(input);
		assert.strictEqual(result.password, '  secret-password-test ');
	});

	it('rejects passwords shorter than 8 characters in register', () => {
		const input = { ...testUser, password: 'test-' };
		assert.throws(() => validateRegister(input), ZodError);
	});

	it('rejects missing required fields in login', () => {
		const input = { email: '', password: '' };
		assert.throws(() => validateLogin(input), ZodError);
	});

	it('accepts a valid login with a short password and normalizes email', () => {
		const input = { email: '  JOHNDOE@Example.COM  ', password: 's' };
		const result = validateLogin(input);
		assert.deepEqual(result, { email: 'johndoe@example.com', password: 's' });
	});

	it('trims and normalizes email and name in register', () => {
		const input = {
			...testUser,
			email: '   JOHNDOE@Example.COM  ',
			name: '   John Doe   ',
		};
		const result = validateRegister(input);
		assert.deepEqual(result, testUser);
	});

	it('strips disallowed role fields in register', () => {
		const result = validateRegister({ ...testUser, role: 'admin', role_id: 2 });
		assert.deepEqual(result, testUser);
	});
});
