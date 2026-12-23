import cors from 'cors';
import { rateLimit } from 'express-rate-limit';

const defaultOrigins = ['http://localhost:3000', 'http://localhost:5173'];

const getAllowedOrigins = () => {
	const envOrigins = (process.env.CORS_ORIGINS || '')
		.split(',')
		.map((origin) => origin.trim().replace(/\/$/, ''))
		.filter(Boolean);

	return [...new Set([...defaultOrigins, ...envOrigins])];
};

export const corsOptions = () =>
	// add later the headers for auth
	cors({
		allowedHeaders: ['Content-Type', 'Authorization'],
		origin: getAllowedOrigins(),
		methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
	});

export const limiter = rateLimit({
	windowMs: 15 * 60 * 1000,
	limit: 100,
	standardHeaders: 'draft-8',
	legacyHeaders: false,
	message: { error: 'Too many requests, please try again later' },
});
