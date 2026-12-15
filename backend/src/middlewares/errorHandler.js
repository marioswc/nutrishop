import { ZodError } from 'zod';

export const errorHandler = (err, _req, res, _next) => {
	if (err.code === '22P02') {
		return res.status(400).json({ error: 'Invalid ID or data format' });
	}

	if (err.code === '23502') {
		return res.status(400).json({ error: 'Missing required fields' });
	}

	if (err.code === '23505') {
		return res.status(409).json({ error: 'Resource already exists' });
	}

	if (err.code === '23503') {
		return res.status(409).json({
			error: 'Operation conflicts with related records',
		});
	}

	if (err.type === 'entity.parse.failed') {
		return res.status(400).json({ error: 'Invalid JSON format' });
	}

	if (err instanceof ZodError) {
		return res.status(400).json({ error: err.issues });
	}

	console.error(err);
	return res.status(500).json({ error: 'Internal Server Error' });
};
