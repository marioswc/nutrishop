import {
	validateCategoryQuery,
	validateCategorySchema,
	validatePartialCategory,
} from '#/schemas/categories.js';
import { categoryService } from '#/services/categories.js';

const getAll = async (req, res) => {
	// validate filters
	const filters = validateCategoryQuery(req.query);
	const data = await categoryService.getAllCat(filters);
	res.status(200).json(data);
};

const getById = async (req, res) => {
	const data = await categoryService.getCatById(req.params.id);
	if (!data) {
		return res.status(404).json({ error: 'item not found' });
	}
	res.status(200).json(data);
};

const createCategory = async (req, res) => {
	// validate with zod
	const result = validateCategorySchema(req.body);
	const data = await categoryService.createCat(result);
	if (!data) {
		return res.status(400).json({ error: 'failed to create a category' });
	}
	res.status(201).json(data);
};

const deleteCategory = async (req, res) => {
	const data = await categoryService.deleteCat(req.params.id);
	if (!data) {
		return res.status(404).json({ error: 'item not found' });
	}
	res.sendStatus(204);
};

const updateCategory = async (req, res) => {
	const result = validateCategorySchema(req.body);
	const data = await categoryService.updateCat(req.params.id, result);
	if (!data) {
		return res.status(404).json({ error: 'content not found' });
	}
	return res.status(200).json(data);
};

const patchCategory = async (req, res) => {
	const result = validatePartialCategory(req.body);
	const data = await categoryService.updateCat(req.params.id, result);
	if (!data) {
		return res.status(404).json({ error: 'content not found' });
	}
	return res.status(200).json(data);
};

export const categoryController = {
	getAll,
	getById,
	createCategory,
	deleteCategory,
	updateCategory,
	patchCategory,
};
