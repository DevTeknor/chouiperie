import express from 'express';
import * as authController from '../controllers/authController';
import { validate } from '../middlewares/validation';
import { loginValidation, passwordResetValidation, resetPasswordEndpointValidation } from '../validators/auth';

const router = express.Router();

// POST /api/auth/login
router.post('/login', loginValidation, validate, authController.login);

// POST /api/auth/logout
router.post('/logout', authController.logout);
router.post('/forgot-password', passwordResetValidation, validate, authController.forgotPassword);
router.post('/reset-password', resetPasswordEndpointValidation, validate, authController.resetPassword);
router.post('/refresh', authController.refresh);

export default router;
