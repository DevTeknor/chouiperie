import express from 'express';
import * as authController from '../controllers/authController';

const router = express.Router();

// POST /api/auth/login
router.post('/login', authController.login);

// POST /api/auth/logout
router.post('/logout', authController.logout);
router.post('/forgot-password', authController.forgotPassword);

export default router;
