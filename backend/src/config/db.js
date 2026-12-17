import 'dotenv/config';
import pg from 'pg';

const { Pool } = pg;

const { PGHOST, PGPORT, PGUSER, PGPASSWORD, PGDATABASE } = process.env;

export const pool = new Pool({
	allowExitOnIdle: true,
	host: PGHOST,
	port: PGPORT,
	user: PGUSER,
	password: PGPASSWORD,
	database: PGDATABASE,
});

try {
	await pool.query('SELECT NOW()');
	console.log('Database connected successfully');
} catch (error) {
	console.error('Database connection failed:', error);
	throw error;
}

export default pool;
