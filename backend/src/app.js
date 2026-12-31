import express from 'express';
import helmet from 'helmet';
import { corsOptions, limiter } from '#/middlewares/CORS.js';
import { errorHandler } from '#/middlewares/errorHandler.js';
import { auth } from '#/routes/auth.js';
import { categories } from '#/routes/categories.js';
import { health } from '#/routes/health.js';
import { products } from '#/routes/products.js';

export const app = express();
app.set('trust proxy', 1);
app.use(helmet());
app.disable('x-powered-by');
app.use(corsOptions());
app.use('/health', health);
app.use(limiter);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api', categories);
app.use('/api', products);
app.use('/api', auth);

app.use((_req, res) => {
	res.status(404).json({ error: 'Endpoint not found' });
});

app.use(errorHandler);
