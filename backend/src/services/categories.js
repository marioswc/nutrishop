import db from '#/config/db.js';

const getAllCat = async ({ name, slug } = {}) => {
	const { rows } = await db.query(
		`SELECT * FROM categories
             WHERE ($1::text IS NULL OR name ILIKE '%' || $1 || '%')
               AND ($2::text IS NULL OR slug ILIKE '%' || $2 || '%')`,
		[name ?? null, slug ?? null],
	);
	return rows;
};

const getCatById = async (catId) => {
	const { rows } = await db.query('SELECT * FROM categories WHERE id = $1', [
		catId,
	]);
	return rows[0];
};

const createCat = async ({ name, slug }) => {
	const { rows } = await db.query(
		'INSERT INTO categories (name, slug) VALUES ($1, $2) RETURNING *',
		[name, slug],
	);
	return rows[0];
};

const deleteCat = async (catId) => {
	const { rows } = await db.query(
		'DELETE FROM categories WHERE id = $1 RETURNING *',
		[catId],
	);
	return rows[0];
};

const updateCat = async (catId, { name, slug }) => {
	const { rows } = await db.query(
		'UPDATE categories SET name = COALESCE($1, name), slug = COALESCE($2, slug) WHERE id = $3 RETURNING *',
		[name, slug, catId],
	);
	return rows[0];
};

export const categoryService = {
	getAllCat,
	getCatById,
	createCat,
	deleteCat,
	updateCat,
};
