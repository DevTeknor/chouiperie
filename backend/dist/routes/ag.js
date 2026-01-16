"use strict";
const express = require('express');
const router = express.Router();
const agController = require('../controllers/agController');
const authenticateToken = require('../middlewares/auth');
const makeUpload = require('../middlewares/upload');
const uploadAg = makeUpload('ag');
// POST /api/ag/create
router.post('/upload', authenticateToken, uploadAg, agController.uploadAg);
// GET /api/ag/all
router.get('/all', authenticateToken, agController.getAllAg);
// GET /api/ag/:id
router.get('/:id', authenticateToken, agController.getAgById);
// DELETE /api/ag/:id
router.delete('/:id', authenticateToken, agController.deleteAgById);
module.exports = router;
