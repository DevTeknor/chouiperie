
import express from 'express';
import * as notificationController from '../controllers/notificationController';
import authenticateToken from '../middlewares/auth';

const router = express.Router();

router.get('/', authenticateToken, notificationController.getNotifications);
router.put('/:id/read', authenticateToken, notificationController.markAsRead);
router.put('/read-all', authenticateToken, notificationController.markAllAsRead);

export default router;
