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

import { previewDocument } from '../controllers/documentController';
// Preview document (no auth required for purely viewing if we want to allow sharing, 
// OR keep it protected. User asked for "viewing", usually implies logged in.
// Let's keep it protected for consistency with access control).
router.get('/:id/preview', authenticateToken, previewDocument);

import { deleteDocument } from '../controllers/documentController';
// Delete document
router.delete('/:id', authenticateToken, deleteDocument);

export default router;
