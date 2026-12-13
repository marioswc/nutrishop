import express from 'express';
import { categories } from './routes/categories.js';

const app = express();

const port = process.env.XPRPORT ?? 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', categories);

app.listen(port, () => {
	console.log(`Listening on port: http://localhost:${port}`);
});
