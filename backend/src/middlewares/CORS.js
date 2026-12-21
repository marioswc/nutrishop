import cors from 'cors';
import { rateLimit } from 'express-rate-limit';

// modify later origins allowed on prod
const originsAllowed = [
	'https://www.mariosdev.me',
	'https://mariosdev.me',
	'http://localhost:3000',
	'http://localhost:5173',
];

export const corsOptions = () =>
	// add later the headers for auth
	cors({
		allowedHeaders: ['Content-Type', 'Authorization'],
		origin: originsAllowed,
		methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
	});

export const limiter = rateLimit({
	windowMs: 15 * 60 * 1000,
	limit: 100,
	standardHeaders: 'draft-8',
	legacyHeaders: false,
	message: { error: 'Too many requests, please try again later' },
});
