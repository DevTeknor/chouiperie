import { Router } from 'express';
import { getAllDocuments, uploadDocument } from '../controllers/documentController';
import authenticateToken from '../middlewares/auth';
import makeDocumentUpload from '../middlewares/uploadDocument';

const router = Router();
const upload = makeDocumentUpload('docs');

// Get all documents (protected)
router.get('/', authenticateToken, getAllDocuments);

// Upload new document
router.post('/', authenticateToken, upload, uploadDocument);

export default router;
