import { Router } from 'express';
import { categoryController } from '#/controllers/categories.js';

export const categories = Router();

categories.get('/categories', categoryController.getAll);

categories.get('/categories/:id', categoryController.getById);

categories.post('/categories', categoryController.createCategory);

categories.put('/categories/:id', categoryController.updateCategory);

categories.patch('/categories/:id', categoryController.patchCategory);

categories.delete('/categories/:id', categoryController.deleteCategory);
