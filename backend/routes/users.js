const express = require('express');
const router = express.Router();
const usersController = require('../controllers/userController');
const authenticateToken = require('../middlewares/authMiddleware');

router.get('/me', authenticateToken, usersController.getCurrentUser);

router.get('/:id', authenticateToken, usersController.getUserById);

router.get('/all', authenticateToken, usersController.getAllUsers);

router.post('/create', authenticateToken, usersController.createUser);

router.put('/:id', authenticateToken, usersController.updateUserById);

router.delete('/:id', authenticateToken, usersController.deleteUserById);

module.exports = router;

