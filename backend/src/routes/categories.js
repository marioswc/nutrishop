import { Router } from 'express';
import { categoryController } from '#/controllers/categories.js';
import { requireAdmin, requireAuth } from '#/middlewares/verifyAuth.js';

export const categories = Router();

categories.get('/categories', categoryController.getAll);

categories.get('/categories/:id', categoryController.getById);

categories.post(
	'/categories',
	requireAuth,
	requireAdmin,
	categoryController.createCategory,
);

categories.put(
	'/categories/:id',
	requireAuth,
	requireAdmin,
	categoryController.updateCategory,
);

categories.patch(
	'/categories/:id',
	requireAuth,
	requireAdmin,
	categoryController.patchCategory,
);

categories.delete(
	'/categories/:id',
	requireAuth,
	requireAdmin,
	categoryController.deleteCategory,
);
