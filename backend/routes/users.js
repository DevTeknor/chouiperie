const express = require('express');
const router = express.Router();
const usersController = require('../controllers/usersController');
const authenticateToken = require('../middlewares/authMiddleware');

router.get('/me', authenticateToken, usersController.getCurrentUser);

module.exports = router;
