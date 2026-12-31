import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from '#/config/db.js';

const signToken = (user) => {
	const secret = process.env.JWT_SECRET;
	if (!secret) throw new Error('JWT_SECRET is not configured');
	return jwt.sign({ id: user.id, role: user.role }, secret, {
		expiresIn: '24h',
	});
};

const register = async ({ name, email, password }) => {
	const passwordHash = await bcrypt.hash(password, 10); // hash passwod
	const { rows } = await db.query(
		`INSERT INTO users (name, email, password_hash, role_id) VALUES ($1, $2,$3, (SELECT id FROM roles WHERE name = 'customer')) RETURNING id, name, email, created_at`,
		[name, email, passwordHash],
	);
	const user = { ...rows[0], role: 'customer' }; // create a copy with adding customer role
	const token = signToken(user);
	return { user, token };
};

const login = async ({ email, password }) => {
	const { rows } = await db.query(
		`SELECT u.id, u.name, u.email, u.password_hash, u.created_at, r.name AS role FROM users AS u JOIN roles AS r ON u.role_id = r.id WHERE u.email = $1`,
		[email],
	);
	const user = rows[0];
	if (!user) return null;
	const isValidPassword = await bcrypt.compare(password, user.password_hash); // compare the password
	if (!isValidPassword) return null;
	const { password_hash: _, ...safeUser } = user; // create a copy and pop password
	const token = signToken(user);
	return { user: safeUser, token };
};

const getById = async (userId) => {
	const { rows } = await db.query(
		'SELECT u.id, u.name, u.email, u.created_at, r.name AS role FROM users AS u JOIN roles AS r ON u.role_id = r.id WHERE u.id = $1',
		[userId],
	);
	return rows[0];
};

export const authService = {
	register,
	login,
	getById,
};
