import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import db from '#/config/db.js';

const migrationsDir = fileURLToPath(new URL('./migrations', import.meta.url));

export async function runMigrations(client) {
	await client.query(`
		CREATE TABLE IF NOT EXISTS schema_migrations (
			filename TEXT PRIMARY KEY,
			applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
		)
	`);

	const { rows: appliedRows } = await client.query(
		'SELECT filename FROM schema_migrations',
	);
	const appliedSet = new Set(appliedRows.map((row) => row.filename));

	const files = (await readdir(migrationsDir))
		.filter((file) => file.endsWith('.sql'))
		.sort();

	const applied = [];
	const skipped = [];

	for (const file of files) {
		if (appliedSet.has(file)) {
			skipped.push(file);
			continue;
		}

		const sql = await readFile(path.join(migrationsDir, file), 'utf8');
		await client.query(sql);
		await client.query('INSERT INTO schema_migrations (filename) VALUES ($1)', [
			file,
		]);
		applied.push(file);
	}

	return { applied, skipped };
}

const isDirectRun =
	process.argv[1] &&
	path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
	const client = await db.connect();

	try {
		await client.query('BEGIN');
		const { applied, skipped } = await runMigrations(client);
		await client.query('COMMIT');
		console.log(
			`Migrations completed: ${applied.length} applied, ${skipped.length} already up to date.`,
		);
	} catch (error) {
		await client.query('ROLLBACK');
		console.error('Error running migrations:', error);
		process.exitCode = 1;
	} finally {
		client.release();
		await db.end();
	}
}
