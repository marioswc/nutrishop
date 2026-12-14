import express from 'express';
import { errorHandler } from '#/middlewares/errorHandler.js';
import { categories } from '#/routes/categories.js';

const app = express();

const port = process.env.XPRPORT ?? 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.disable('x-powered-by');

app.use('/api', categories);

app.use((_req, res) => {
	res.status(404).json({ error: 'Endpoint not found' });
});

app.use(errorHandler);

app.listen(port, () => {
	console.log(`Listening on port: http://localhost:${port}`);
});
