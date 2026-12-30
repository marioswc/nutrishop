export const requireAuth = (req, res, next) => {
	const authHeader = req.headers.authorization;
	const expectedKey = process.env.ADMIN_KEY;
	// add validation for the expected before try
	if (!expectedKey) {
		return res.status(500).json({ error: 'Server is not configured' });
	}

	if (!authHeader) {
		return res.status(401).json({ error: 'Access denied, validation failed' });
	}
	// check if the content of header match
	if (authHeader !== expectedKey) {
		return res.status(401).json({ error: 'Access denied, invalid auth code' });
	}
	return next();
};
