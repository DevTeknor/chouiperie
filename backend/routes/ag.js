const express = require('express');
const router = express.Router();
const agController = require('../controllers/agController');

const makeUpload = require('../middlewares/uploadMiddleware');
const uploadAg  = makeUpload('ag');

// POST /api/ag/create
router.post('/create', uploadAg, agController.uploadAg);

// GET /api/ag/all
router.get('/all', agController.getAllAg);

// GET /api/ag/:id
router.get('/:id', agController.getAgById);

// DELETE /api/ag/:id
router.delete('/:id', agController.deleteAgById);

module.exports = router;