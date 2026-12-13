import 'dotenv/config';
import pg from 'pg';

const { Pool } = pg;

const { PGHOST, PGPORT, PGUSER, PGPASSWORD, PGDATABASE } = process.env;
// postgresql://postgres@127.0.0.1:5432/postgres
const connectionString = `postgresql://${PGUSER}:${PGPASSWORD}@${PGHOST}:${PGPORT}/${PGDATABASE}`;

export const pool = new Pool({
	allowExitOnIdle: true,
	connectionString,
});

try {
	await pool.query('SELECT NOW()');
} catch (error) {
	console.log(error);
}

export default pool;
