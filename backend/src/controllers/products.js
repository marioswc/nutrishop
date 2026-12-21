import {
	validatePartialProduct,
	validateProductQuery,
	validateProductSchema,
} from '#/schemas/products.js';
import { productService } from '#/services/products.js';

const getAll = async (req, res) => {
	// validate filters
	const filters = validateProductQuery(req.query);
	const data = await productService.getAll(filters);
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
	// validate with zod
	const result = validateProductSchema(req.body);
	const data = await productService.createProd(result);
	if (!data) {
		return res.status(400).json({ error: 'failed creating product' });
	}
	return res.status(201).json(data);
};

const updateProd = async (req, res) => {
	// validate with zod
	const result = validateProductSchema(req.body);
	const data = await productService.updateProd(req.params.id, result);
	if (!data) {
		return res.status(404).json({ error: 'item not found' });
	}
	return res.status(200).json(data);
};

const patchProd = async (req, res) => {
	const result = validatePartialProduct(req.body);
	const data = await productService.updateProd(req.params.id, result);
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
	patchProd,
};
