import 'dotenv/config';
import { app } from '#/app.js';

const port = process.env.PORT ?? process.env.XPRPORT ?? 3000;

app.listen(port, () => {
	console.log(`Listening on port: http://localhost:${port}`);
});
