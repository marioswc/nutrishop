import db from '#/config/db.js';
import { runMigrations } from '../db/run-migrations.js';
import seedData from './nutrishop_seed.json' with { type: 'json' };

const client = await db.connect();

try {
	await client.query('BEGIN');

	const { applied } = await runMigrations(client);

	let productCount = 0;

	for (const cat of seedData) {
		const { rows } = await client.query(
			`INSERT INTO categories (name, slug)
			 VALUES ($1, $2)
			 ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name
			 RETURNING id`,
			[cat.name, cat.slug],
		);
		const categoryId = rows[0].id;

		for (const prod of cat.products) {
			const { rowCount } = await client.query(
				`INSERT INTO products (name, description, price, stock, category_id, image)
				 VALUES ($1, $2, $3, $4, $5, $6)
				 ON CONFLICT (name, category_id) DO UPDATE SET
				 	description = EXCLUDED.description,
				 	price = EXCLUDED.price,
				 	stock = EXCLUDED.stock,
				 	image = EXCLUDED.image`,
				[
					prod.name,
					prod.description,
					prod.price,
					prod.stock,
					categoryId,
					prod.image,
				],
			);
			productCount += rowCount;
		}
	}

	await client.query('COMMIT');
	console.log(
		`Seed completed: ${applied.length} migration(s) applied, ${seedData.length} categories processed, ${productCount} new products inserted.`,
	);
} catch (error) {
	await client.query('ROLLBACK');
	console.error('Error running seed:', error);
	process.exitCode = 1;
} finally {
	client.release();
	await db.end();
}
