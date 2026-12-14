import { categoryService } from '#/services/categories.js';

const getAll = async (_req, res) => {
	const data = await categoryService.getAllCat();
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
	const { name, slug } = req.body ?? {};

	if (!name?.trim() || !slug?.trim()) {
		return res.status(400).json({ error: 'Missing required fields' });
	}

	const data = await categoryService.createCat(name?.trim(), slug?.trim());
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
	const { name, slug } = req.body ?? {};

	if (!name?.trim() || !slug?.trim()) {
		return res.status(400).json({ error: 'Missing required fields' });
	}

	const data = await categoryService.updateCat(
		req.params.id,
		name?.trim(),
		slug?.trim(),
	);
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
};
