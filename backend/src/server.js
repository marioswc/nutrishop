import express from 'express';
import { corsOptions } from '#/middlewares/CORS.js';
import { errorHandler } from '#/middlewares/errorHandler.js';
import { categories } from '#/routes/categories.js';
import { products } from '#/routes/products.js';

const app = express();

const port = process.env.XPRPORT ?? 3000;

app.use(corsOptions());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.disable('x-powered-by');
app.use('/api', categories);
app.use('/api', products);

app.use((_req, res) => {
	res.status(404).json({ error: 'Endpoint not found' });
});

app.use(errorHandler);

app.listen(port, () => {
	console.log(`Listening on port: http://localhost:${port}`);
});
