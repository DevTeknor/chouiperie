import express from 'express';
import * as usersController from '../controllers/userController';
import authenticateToken from '../middlewares/auth';
import { validate } from '../middlewares/validation';
import { updateUserValidation } from '../validators/user';

const router = express.Router();

// GET /api/users/me
router.get('/me', authenticateToken, usersController.getCurrentUser);

// GET /api/users/all
router.get('/all', authenticateToken, usersController.getAllUsers);

// GET /api/users/:id/profile
router.get('/:id/profile', authenticateToken, usersController.getProfile);

// GET /api/users/:id
router.get('/:id', authenticateToken, usersController.getUserById);

// POST /api/users/create
router.post('/create', authenticateToken, usersController.createUser);

// PUT /api/users/:id
router.put('/:id', authenticateToken, updateUserValidation, validate, usersController.updateUserById);

// POST /api/users/:id/media
import upload from '../middlewares/upload';
router.post('/:id/media', authenticateToken, upload('profiles'), usersController.uploadUserMedia);

// DELETE /api/users/:id
router.delete('/:id', authenticateToken, usersController.deleteUserById);

export default router;
