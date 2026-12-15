import { productService } from '#/services/products.js';

const getAll = async (_req, res) => {
	const data = await productService.getAll();
	return res.status(200).json(data);
};

const getProdById = async (req, res) => {
	const data = await productService.getById(req.params.id);
	if (!data) {
		return res.status(404).json({ error: 'item not found' });
	}
	return res.status(200).json(data);
};

const createProd = async (req, res) => {
	const { name, description, price, stock, category_id, image } =
		req.body ?? {};
	// validate data before request
	if (
		!name?.trim() ||
		!description?.trim() ||
		price === undefined ||
		stock === undefined ||
		category_id === undefined ||
		!image?.trim()
	) {
		return res.status(400).json({ error: 'Missing required fields' });
	}

	const data = await productService.createProd(
		name?.trim(),
		description?.trim(),
		price,
		stock,
		category_id,
		image?.trim(),
	);
	if (!data) {
		return res.status(400).json({ error: 'failed creating product' });
	}
	return res.status(201).json(data);
};

const updateProd = async (req, res) => {
	const { name, description, price, stock, category_id, image } =
		req.body ?? {};
	// validate data before request
	if (
		!name?.trim() ||
		!description?.trim() ||
		price === undefined ||
		stock === undefined ||
		category_id === undefined ||
		!image?.trim()
	) {
		return res.status(400).json({ error: 'Missing required fields' });
	}

	const data = await productService.updateProd(
		req.params.id,
		name?.trim(),
		description?.trim(),
		price,
		stock,
		category_id,
		image?.trim(),
	);
	if (!data) {
		return res.status(404).json({ error: 'item not found' });
	}
	return res.status(200).json(data);
};

const deleteProd = async (req, res) => {
	const data = await productService.deleteProd(req.params.id);
	if (!data) {
		return res.status(404).json({ error: 'item not found' });
	}
	return res.sendStatus(204);
};

export const productController = {
	getAll,
	getProdById,
	createProd,
	updateProd,
	deleteProd,
};
