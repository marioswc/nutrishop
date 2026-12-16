import cors from 'cors';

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
