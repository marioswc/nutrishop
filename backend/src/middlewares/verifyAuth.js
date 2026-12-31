import jwt from 'jsonwebtoken';

export const requireAuth = (req, res, next) => {
	const authHeader = req.headers.authorization;
	const expectedKey = process.env.JWT_SECRET;
	// add validation for the expected before try
	if (!expectedKey)
		return res.status(500).json({ error: 'Server is not configured' });
	// check auth header with the default jwt token
	if (!authHeader?.startsWith('Bearer '))
		return res.status(401).json({ error: 'Access denied, validation failed' });
	// get the token
	const token = authHeader.slice(7);
	// check if the content of header match
	try {
		const payload = jwt.verify(token, expectedKey);
		req.user = payload;
		return next();
	} catch (error) {
		console.error(error);
		return res.status(401).json({ error: 'Invalid or expired token' });
	}
};

export const requireAdmin = (req, res, next) => {
	if (req?.user?.role !== 'admin')
		return res.status(403).json({ error: 'Forbidden admin access required' });
	return next();
};
