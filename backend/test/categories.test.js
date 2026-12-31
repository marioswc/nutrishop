import assert from 'node:assert/strict';
import { after, describe, it } from 'node:test';
import jwt from 'jsonwebtoken';
import request from 'supertest';
import { app } from '#/app.js';
import db from '#/config/db.js';

describe('Categories API (/api/categories)', () => {
	// initialize data to use
	let createdCategoryId;
	const testCategory = {
		name: 'Test Category',
		slug: `test-category-${Date.now()}`,
	};
	const adminToken = jwt.sign(
		{ id: 1, role: 'admin' },
		process.env.JWT_SECRET,
		{ expiresIn: '1h' },
	);
	const customerToken = jwt.sign(
		{ id: 2, role: 'customer' },
		process.env.JWT_SECRET,
		{ expiresIn: '1h' },
	);

	after(async () => {
		if (createdCategoryId) {
			await db.query('DELETE FROM categories WHERE id = $1', [
				createdCategoryId,
			]);
		}
		await db.end();
	});

	it('GET /api/categories responds with 200 and an array', async () => {
		const routeCategory = '/api/categories';
		const response = await request(app).get(routeCategory);
		assert.strictEqual(response.status, 200);
		assert.ok(Array.isArray(response.body));
	});

	it('GET /api/categories/:id responds with 404 when not found', async () => {
		const notExistingId = 999999;
		const response = await request(app).get(`/api/categories/${notExistingId}`);

		assert.strictEqual(response.status, 404);
	});

	it('GET /api/categories responds with 200 and an empty array when query has no matches', async () => {
		const routeCategory = '/api/categories';
		const queryParam = { name: 'Hamburger' };

		const response = await request(app).get(routeCategory).query(queryParam);

		assert.strictEqual(response.status, 200);
		assert.deepEqual(response.body, []);
	});

	it('POST /api/categories responds with 401 when Authorization header is missing', async () => {
		const response = await request(app)
			.post('/api/categories')
			.send(testCategory);

		assert.strictEqual(response.status, 401);
	});

	it('POST /api/categories responds with 401 when Authorization header is invalid', async () => {
		const response = await request(app)
			.post('/api/categories')
			.set('Authorization', 'invalid-key')
			.send(testCategory);

		assert.strictEqual(response.status, 401);
	});

	it('POST /api/categories responds with 403 when Authorization header requires admin', async () => {
		const response = await request(app)
			.post('/api/categories')
			.set('Authorization', `Bearer ${customerToken}`)
			.send(testCategory);

		assert.strictEqual(response.status, 403);
	});

	it('POST /api/categories responds with 201 when creating a category', async () => {
		const payload = testCategory;
		const response = await request(app)
			.post('/api/categories')
			.set('Authorization', `Bearer ${adminToken}`)
			.send(payload);

		assert.strictEqual(response.status, 201);
		assert.strictEqual(response.body.name, payload.name);
		assert.strictEqual(response.body.slug, payload.slug);
		assert.ok(response.body.id);
		// assign the id after create
		createdCategoryId = response.body.id;
	});

	it('POST /api/categories responds with 409 for a duplicate slug', async () => {
		const response = await request(app)
			.post('/api/categories')
			.set('Authorization', `Bearer ${adminToken}`)
			.send(testCategory);

		assert.strictEqual(response.status, 409);
	});

	it('POST /api/categories responds with 400 for invalid fields', async () => {
		const invalidPayload = { name: '', slug: 'Slug Con Espacios!' };
		const response = await request(app)
			.post('/api/categories')
			.set('Authorization', `Bearer ${adminToken}`)
			.send(invalidPayload);
		assert.strictEqual(response.status, 400);
	});

	it('GET /api/categories/:id responds with 200 for an existing category', async () => {
		const response = await request(app).get(
			`/api/categories/${createdCategoryId}`,
		);

		assert.strictEqual(response.status, 200);
	});

	it('PATCH /api/categories/:id responds with 200 when updating partially', async () => {
		const updateCategoryTest = {
			name: 'Update Test',
		};

		const response = await request(app)
			.patch(`/api/categories/${createdCategoryId}`)
			.set('Authorization', `Bearer ${adminToken}`)
			.send(updateCategoryTest);

		assert.strictEqual(response.status, 200);
		assert.strictEqual(response.body.name, updateCategoryTest.name);
	});

	it('PATCH /api/categories/:id responds with 400 for an empty payload', async () => {
		const emptyPayload = {};
		const response = await request(app)
			.patch(`/api/categories/${createdCategoryId}`)
			.set('Authorization', `Bearer ${adminToken}`)
			.send(emptyPayload);

		assert.strictEqual(response.status, 400);
	});

	it('PUT /api/categories/:id responds with 200 when replacing a category', async () => {
		const fullUpdatePayload = {
			name: 'Full Update Test',
			slug: `full-update-test-${Date.now()}`,
		};

		const response = await request(app)
			.put(`/api/categories/${createdCategoryId}`)
			.set('Authorization', `Bearer ${adminToken}`)
			.send(fullUpdatePayload);

		assert.strictEqual(response.status, 200);
		assert.strictEqual(response.body.name, fullUpdatePayload.name);
		assert.strictEqual(response.body.slug, fullUpdatePayload.slug);
	});

	it('DELETE /api/categories/:id responds with 204 when deleting a category', async () => {
		const response = await request(app)
			.delete(`/api/categories/${createdCategoryId}`)
			.set('Authorization', `Bearer ${adminToken}`);

		assert.strictEqual(response.status, 204);
		createdCategoryId = null;
	});

	it('GET /api/non-existent-route responds with 404', async () => {
		const response = await request(app).get('/api/non-existent-route');

		assert.strictEqual(response.status, 404);
		assert.deepEqual(response.body, { error: 'Endpoint not found' });
	});
});
