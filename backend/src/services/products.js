import db from '#/config/db.js';

const getAll = async () => {
	const { rows } = await db.query('SELECT * FROM products');
	return rows;
};

const getById = async (prodId) => {
	const { rows } = await db.query('SELECT * FROM products WHERE id = $1', [
		prodId,
	]);
	return rows[0];
};

const createProd = async ({
	name,
	description,
	price,
	stock,
	category_id,
	image,
}) => {
	const { rows } = await db.query(
		'INSERT INTO products (name, description, price, stock, category_id, image) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
		[name, description, price, stock, category_id, image],
	);
	return rows[0];
};

const updateProd = async (
	prodId,
	{ name, description, price, stock, category_id, image },
) => {
	const { rows } = await db.query(
		'UPDATE products SET name = COALESCE($1, name), description = COALESCE($2, description), price = COALESCE($3, price),stock = COALESCE($4, stock), category_id = COALESCE($5, category_id), image = COALESCE($6, image) WHERE id = $7 RETURNING *',
		[name, description, price, stock, category_id, image, prodId],
	);
	return rows[0];
};

const deleteProd = async (prodId) => {
	const { rows } = await db.query(
		'DELETE FROM products WHERE id = $1 RETURNING *',
		[prodId],
	);
	return rows[0];
};

export const productService = {
	getAll,
	getById,
	createProd,
	updateProd,
	deleteProd,
};
