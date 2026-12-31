import { validateLogin, validateRegister } from '#/schemas/auth.js';
import { authService } from '#/services/auth.js';

const registerAccount = async (req, res) => {
	const dataAccount = validateRegister(req.body);
	const result = await authService.register(dataAccount);
	return res.status(201).json(result);
};

const loginAccount = async (req, res) => {
	const dataAccount = validateLogin(req.body);
	const result = await authService.login(dataAccount);
	if (!result)
		return res.status(401).json({ error: 'Invalid email or password' });
	return res.status(200).json(result);
};

const meUser = async (req, res) => {
	const result = await authService.getById(req.user.id); // just send the user id
	if (!result) return res.status(404).json({ error: 'User not found' });
	return res.status(200).json(result);
};

export const authController = {
	registerAccount,
	loginAccount,
	meUser,
};
