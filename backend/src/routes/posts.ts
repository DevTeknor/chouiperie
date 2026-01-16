import express from 'express';
import * as postController from '../controllers/postController';
import { verifyTokenOnly, verifyTokenOptional } from '../middlewares/auth';

const router = express.Router();

// POST /api/posts/create
router.post('/create', verifyTokenOnly, postController.createPost);

// GET /api/posts/all
router.get('/all', verifyTokenOnly, postController.getAllPosts);
router.get('/recent', verifyTokenOnly, postController.getRecentPosts);
router.get('/:id', verifyTokenOptional, postController.getPostById);
router.get('/:id/replies', verifyTokenOptional, postController.getReplies);
router.post('/:id/like', verifyTokenOnly, postController.toggleLike);
router.put('/:id', verifyTokenOnly, postController.updatePostById);
router.delete('/:id', verifyTokenOnly, postController.deletePostById);

export default router;
