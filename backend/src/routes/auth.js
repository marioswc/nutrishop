import { Router } from 'express';
import { authController } from '#/controllers/auth.js';
import { requireAuth } from '#/middlewares/verifyAuth.js';

export const auth = Router();

auth.post('/auth/login', authController.loginAccount);
auth.post('/auth/register', authController.registerAccount);
auth.get('/auth/me', requireAuth, authController.meUser);
