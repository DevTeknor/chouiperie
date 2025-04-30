const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
// const authenticateToken = require('../middlewares/authMiddleware');

// POST /api/login
router.post('/login', authController.login);

// POST /api/logout
router.post('/logout', authController.logout);


module.exports = router;
