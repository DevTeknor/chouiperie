const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authenticateToken = require('../middlewares/authMiddleware');

// POST /api/login
router.post('/login', authController.login);

// GET /api/profile
router.get('/profile', authenticateToken, (req, res) => {
  res.json({ message: 'Bienvenue utilisateur connecté !', user: req.user });
});

module.exports = router;
