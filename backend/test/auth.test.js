import assert from 'node:assert/strict';
import { after, describe, it } from 'node:test';
import request from 'supertest';
import { app } from '#/app.js';
import db from '#/config/db.js';

describe('Authentication API (/api/auth)', () => {
	let createdCustomerId;
	let authToken;
	const testUser = {
		name: 'John Doe',
		email: `johndoe-${Date.now()}@example.com`,
		password: 'secret-password-test',
	};

	after(async () => {
		if (createdCustomerId) {
			await db.query('DELETE FROM users WHERE id = $1', [createdCustomerId]);
		}
		await db.end();
	});

	it('POST /api/auth/register responds with 201 and assigns the default customer role', async () => {
		const routeRegister = '/api/auth/register';
		const response = await request(app).post(routeRegister).send(testUser);
		assert.strictEqual(response.status, 201);
		assert.strictEqual(response.body.user.role, 'customer');
		assert.strictEqual(response.body.user.password_hash, undefined);
		assert.ok(response.body.token);
		createdCustomerId = response.body.user.id;
		authToken = response.body.token;
	});

	it('POST /api/auth/register responds with 409 for a duplicate email', async () => {
		const routeRegister = '/api/auth/register';
		const response = await request(app).post(routeRegister).send(testUser);
		assert.strictEqual(response.status, 409);
	});

	it('POST /api/auth/register responds with 400 for invalid fields', async () => {
		const routeRegister = '/api/auth/register';
		const dataAcc = { name: 'John Doe', email: 'John Doe', password: 'd' };
		const response = await request(app).post(routeRegister).send(dataAcc);
		assert.strictEqual(response.status, 400);
	});

	it('POST /api/auth/login responds with 200 for valid credentials', async () => {
		const routeLogin = '/api/auth/login';
		const dataAcc = { email: testUser.email, password: testUser.password };
		const response = await request(app).post(routeLogin).send(dataAcc);
		assert.strictEqual(response.status, 200);
		assert.strictEqual(response.body.user.email, dataAcc.email);
		assert.strictEqual(response.body.user.role, 'customer');
		assert.strictEqual(response.body.user.password_hash, undefined);
		assert.ok(response.body.token);
	});

	it('POST /api/auth/login responds with 401 for invalid credentials', async () => {
		const routeLogin = '/api/auth/login';
		const dataAcc = {
			email: 'incorrect@example.com',
			password: 'incorrect-secret-pass',
		};
		const response = await request(app).post(routeLogin).send(dataAcc);
		assert.strictEqual(response.status, 401);
		assert.strictEqual(response.body.password_hash, undefined);
	});

	it('GET /api/auth/me responds with 200 for a valid token', async () => {
		const routeMe = '/api/auth/me';
		const response = await request(app)
			.get(routeMe)
			.set('Authorization', `Bearer ${authToken}`);
		assert.strictEqual(response.status, 200);
		assert.strictEqual(response.body.email, testUser.email);
		assert.strictEqual(response.body.password_hash, undefined);
	});

	it('GET /api/auth/me responds with 401 for an invalid token', async () => {
		const routeMe = '/api/auth/me';
		const invalidToken = 'invalid-token';
		const response = await request(app)
			.get(routeMe)
			.set('Authorization', `Bearer ${invalidToken}`);
		assert.strictEqual(response.status, 401);
	});

	it('GET /api/auth/me responds with 401 when the Authorization header is missing', async () => {
		const routeMe = '/api/auth/me';
		const response = await request(app).get(routeMe);
		assert.strictEqual(response.status, 401);
	});
});
