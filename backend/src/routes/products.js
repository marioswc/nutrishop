import { Router } from 'express';
import { productController } from '#/controllers/products.js';
import { requireAdmin, requireAuth } from '#/middlewares/verifyAuth.js';

export const products = Router();

products.get('/products', productController.getAll);

products.get('/products/:id', productController.getProdById);

products.post(
	'/products',
	requireAuth,
	requireAdmin,
	productController.createProd,
);

products.put(
	'/products/:id',
	requireAuth,
	requireAdmin,
	productController.updateProd,
);

products.patch(
	'/products/:id',
	requireAuth,
	requireAdmin,
	productController.patchProd,
);

products.delete(
	'/products/:id',
	requireAuth,
	requireAdmin,
	productController.deleteProd,
);
