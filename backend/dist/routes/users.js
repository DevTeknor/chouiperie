"use strict";
const express = require('express');
const router = express.Router();
const usersController = require('../controllers/userController');
const authenticateToken = require('../middlewares/auth');
// GET /api/users/me
router.get('/me', authenticateToken, usersController.getCurrentUser);
// GET /api/users/:id
router.get('/:id', authenticateToken, usersController.getUserById);
// GET /api/users/all
router.get('/all', authenticateToken, usersController.getAllUsers);
// POST /api/users/create
router.post('/create', authenticateToken, usersController.createUser);
// PUT /api/users/:id
router.put('/:id', authenticateToken, usersController.updateUserById);
// DELETE /api/users/:id
router.delete('/:id', authenticateToken, usersController.deleteUserById);
module.exports = router;
