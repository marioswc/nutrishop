import db from '#/config/db.js';

const getAll = async ({
	name,
	description,
	price,
	stock,
	category_id,
	page = 1,
	limit = 10,
} = {}) => {
	const offset = (page - 1) * limit;
	const whereClause = `             
			WHERE ($1::text IS NULL OR name ILIKE '%' || $1 || '%')
               AND ($2::text IS NULL OR description ILIKE '%' || $2 || '%')
               AND ($3::numeric IS NULL OR price = $3)
               AND ($4::int IS NULL OR stock = $4)
               AND ($5::int IS NULL OR category_id = $5)`;
	const filterValues = [
		name ?? null,
		description ?? null,
		price ?? null,
		stock ?? null,
		category_id ?? null,
	];
	const [productsResult, countResult] = await Promise.all([
		// 1) get te products
		db.query(
			`SELECT * FROM products
    		 ${whereClause}
    		 ORDER BY id ASC
                 LIMIT $6 OFFSET $7`,
			[...filterValues, limit, offset],
		),
		// 2) get total products
		db.query(
			`SELECT COUNT(*)::int AS total FROM products
    		 ${whereClause}`,
			filterValues,
		),
	]);
	const total = countResult.rows[0].total;
	const totalPages = Math.ceil(total / limit);
	return {
		data: productsResult.rows,
		pagination: {
			page,
			limit,
			total,
			totalPages,
			hasNextPage: page < totalPages,
			hasPrevPage: page > 1,
		},
	};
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
