import { Router } from 'express';
import db from '#/config/db.js';

export const health = Router();

health.get('/', async (_req, res) => {
	try {
		await db.query('SELECT 1');
		return res.status(200).json({ status: 'ok', database: 'Connected' });
	} catch {
		return res.status(503).json({ status: 'error', database: 'disconnected' });
	}
});
