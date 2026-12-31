import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import jwt from 'jsonwebtoken';
import request from 'supertest';
import { app } from '#/app.js';
import db from '#/config/db.js';

describe('Products API (/api/products)', () => {
	// init data to use
	let createdCategoryId;
	let createdCategorySlug;
	let createdProductId;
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

	// create temp category for associated products
	before(async () => {
		const data = {
			name: 'Temp Category',
			slug: `temp-category-${Date.now()}`,
		};
		const response = await request(app)
			.post('/api/categories')
			.set('Authorization', `Bearer ${adminToken}`)
			.send(data);
		assert.strictEqual(response.status, 201);
		createdCategoryId = response.body.id;
		createdCategorySlug = response.body.slug;
	});

	after(async () => {
		if (createdProductId) {
			await db.query('DELETE FROM products WHERE id = $1', [createdProductId]);
		}
		if (createdCategoryId) {
			await db.query('DELETE FROM categories WHERE id = $1', [
				createdCategoryId,
			]);
		}
		await db.end();
	});

	it('GET /api/products responds with 200 and paginated products using default pagination', async () => {
		const routeProduct = '/api/products';
		const response = await request(app).get(routeProduct);
		assert.strictEqual(response.status, 200);
		assert.strictEqual(response.body.pagination.page, 1);
		assert.strictEqual(response.body.pagination.limit, 10);
		assert.ok(Array.isArray(response.body.data));
	});

	it('GET /api/products responds with 200 and respects page and limit params', async () => {
		const routeProduct = '/api/products';
		const queryParams = { page: 1, limit: 2 };
		const response = await request(app).get(routeProduct).query(queryParams);
		assert.strictEqual(response.status, 200);
		assert.ok(Array.isArray(response.body.data));
		assert.ok(response.body.data.length <= 2);
		assert.strictEqual(response.body.pagination.page, 1);
		assert.strictEqual(response.body.pagination.limit, 2);
	});

	it('GET /api/products responds with 400 when limit exceeds max', async () => {
		const routeProduct = '/api/products';
		const queryParams = { limit: 40 };
		const response = await request(app).get(routeProduct).query(queryParams);
		assert.strictEqual(response.status, 400);
	});

	it('GET /api/products responds with 200 and empty results when query has no matches', async () => {
		const routeProduct = '/api/products';
		const queryParam = { name: 'Fries' };

		const response = await request(app).get(routeProduct).query(queryParam);

		assert.strictEqual(response.status, 200);
		assert.strictEqual(response.body.pagination.total, 0);
		assert.strictEqual(response.body.pagination.totalPages, 0);
		assert.deepEqual(response.body.data, []);
	});

	it('POST /api/products responds with 401 when Authorization header is missing', async () => {
		const payload = {
			name: `Unauthorized Whey ${Date.now()}`,
			description: 'Test product description',
			price: 49.99,
			stock: 10,
			category_id: createdCategoryId,
			image: 'https://placehold.co/600x600/111111/ffffff?text=Test',
		};
		const response = await request(app).post('/api/products').send(payload);
		assert.strictEqual(response.status, 401);
	});

	it('POST /api/products responds with 403 when Authorization header requires admin', async () => {
		const payload = {
			name: `Unauthorized Whey ${Date.now()}`,
			description: 'Test product description',
			price: 49.99,
			stock: 10,
			category_id: createdCategoryId,
			image: 'https://placehold.co/600x600/111111/ffffff?text=Test',
		};
		const response = await request(app)
			.post('/api/products')
			.set('Authorization', `Bearer ${customerToken}`)
			.send(payload);
		assert.strictEqual(response.status, 403);
	});

	it('POST /api/products responds with 401 when Authorization header is invalid', async () => {
		const payload = {
			name: `Unauthorized Whey ${Date.now()}`,
			description: 'Test product description',
			price: 49.99,
			stock: 10,
			category_id: createdCategoryId,
			image: 'https://placehold.co/600x600/111111/ffffff?text=Test',
		};
		const response = await request(app)
			.post('/api/products')
			.set('Authorization', 'invalid-key')
			.send(payload);
		assert.strictEqual(response.status, 401);
	});

	it('POST /api/products responds with 201 and normalizes fields when creating a product', async () => {
		const routeProduct = '/api/products';
		const payload = {
			name: `     Test Whey ${Date.now()}     `,
			description: '   Test product description ',
			price: 49.99,
			stock: 10,
			category_id: createdCategoryId,
			image: 'https://placehold.co/600x600/111111/ffffff?text=Test',
		};
		const response = await request(app)
			.post(routeProduct)
			.set('Authorization', `Bearer ${adminToken}`)
			.send(payload);
		assert.strictEqual(response.status, 201);
		assert.deepEqual(response.body.name, payload.name.trim());
		assert.deepEqual(response.body.category_id, payload.category_id);
		assert.ok(response.body.id);
		createdProductId = response.body.id;
	});

	it('POST /api/products responds with 400 for empty required fields', async () => {
		const routeProduct = '/api/products';
		const payload = {
			name: '',
			description: 'Test product description',
			price: 49.99,
			stock: 10,
			category_id: createdCategoryId,
			image: 'https://placehold.co/600x600/111111/ffffff?text=Test',
		};
		const response = await request(app)
			.post(routeProduct)
			.set('Authorization', `Bearer ${adminToken}`)
			.send(payload);
		assert.strictEqual(response.status, 400);
	});

	it('POST /api/products responds with 409 for a non-existent category_id', async () => {
		const payload = {
			name: `Orphan Product ${Date.now()}`,
			description: 'Product with invalid foreign key',
			price: 29.99,
			stock: 5,
			category_id: 999999,
			image: 'https://placehold.co/600x600/111111/ffffff?text=Orphan',
		};
		const response = await request(app)
			.post('/api/products')
			.set('Authorization', `Bearer ${adminToken}`)
			.send(payload);
		assert.strictEqual(response.status, 409);
	});

	it('GET /api/products/:id responds with 200 and includes category details for an existing product', async () => {
		const routeProduct = `/api/products/${createdProductId}`;
		const response = await request(app).get(routeProduct);
		assert.strictEqual(response.status, 200);
		assert.strictEqual(response.body.id, createdProductId);
		assert.strictEqual(response.body.category_name, 'Temp Category');
		assert.strictEqual(response.body.category_slug, createdCategorySlug);
	});

	it('GET /api/products includes category_name and category_slug in returned items', async () => {
		const response = await request(app)
			.get('/api/products')
			.query({ category_id: createdCategoryId });
		assert.strictEqual(response.status, 200);
		assert.strictEqual(response.body.data.length, 1);
		assert.strictEqual(response.body.data[0].id, createdProductId);
		assert.strictEqual(response.body.data[0].category_name, 'Temp Category');
		assert.strictEqual(
			response.body.data[0].category_slug,
			createdCategorySlug,
		);
	});

	it('GET /api/products/:id responds with 404 when not found', async () => {
		const notExistingId = 999999;
		const routeProduct = `/api/products/${notExistingId}`;
		const response = await request(app).get(routeProduct);
		assert.strictEqual(response.status, 404);
	});

	it('PATCH /api/products/:id responds with 200 when updating partially', async () => {
		const routeProduct = `/api/products/${createdProductId}`;
		const payload = {
			name: 'Test updated',
			description: 'Test product description updated',
		};

		const response = await request(app)
			.patch(routeProduct)
			.set('Authorization', `Bearer ${adminToken}`)
			.send(payload);
		assert.strictEqual(response.body.name, payload.name);
		assert.strictEqual(response.status, 200);
	});

	it('PATCH /api/products/:id responds with 400 for invalid fields', async () => {
		const routeProduct = `/api/products/${createdProductId}`;
		const payload = {
			name: '',
			description: 'Test product description updated',
		};
		const response = await request(app)
			.patch(routeProduct)
			.set('Authorization', `Bearer ${adminToken}`)
			.send(payload);
		assert.strictEqual(response.status, 400);
	});

	it('PUT /api/products/:id responds with 200 when replacing a product', async () => {
		const routeProduct = `/api/products/${createdProductId}`;
		const payload = {
			name: `Full Updated Whey ${Date.now()}`,
			description: 'Full updated product description',
			price: 59.99,
			stock: 20,
			category_id: createdCategoryId,
			image: 'https://placehold.co/600x600/111111/ffffff?text=Updated',
		};

		const response = await request(app)
			.put(routeProduct)
			.set('Authorization', `Bearer ${adminToken}`)
			.send(payload);
		assert.strictEqual(response.status, 200);
		assert.strictEqual(response.body.name, payload.name);
		assert.strictEqual(Number(response.body.price), payload.price);
		assert.strictEqual(response.body.stock, payload.stock);
	});

	it('DELETE /api/products/:id responds with 404 when not found', async () => {
		const notExistingId = 999999;
		const routeProduct = `/api/products/${notExistingId}`;
		const response = await request(app)
			.delete(routeProduct)
			.set('Authorization', `Bearer ${adminToken}`);
		assert.strictEqual(response.status, 404);
	});

	it('DELETE /api/products/:id responds with 204 when deleting a product', async () => {
		const routeProduct = `/api/products/${createdProductId}`;
		const response = await request(app)
			.delete(routeProduct)
			.set('Authorization', `Bearer ${adminToken}`);
		assert.strictEqual(response.status, 204);
		createdProductId = null;
	});
});
