import express from 'express';
import * as agController from '../controllers/agController';
import authenticateToken from '../middlewares/auth';
import makeUpload from '../middlewares/upload';

const router = express.Router();
const uploadAg = makeUpload('ag');

// POST /api/ag/upload
router.post('/upload', authenticateToken, uploadAg, agController.uploadAg);

// GET /api/ag/all
router.get('/all', authenticateToken, agController.getAllAg);

// GET /api/ag/:id
router.get('/:id', authenticateToken, agController.getAgById);

// DELETE /api/ag/:id
router.delete('/:id', authenticateToken, agController.deleteAgById);

export default router;
