import { Router } from 'express';
import * as statsController from '../controllers/statsController';

import { authenticateToken } from '../middlewares/auth';

const router = Router();

router.get('/', statsController.getCommunityStats);
router.get('/me', authenticateToken, statsController.getUserStats);

export default router;
