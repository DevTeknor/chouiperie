import express from 'express';
import * as postController from '../controllers/postController';
import { verifyTokenOnly, verifyTokenOptional } from '../middlewares/auth';
import { validate } from '../middlewares/validation';
import { createPostValidation, updatePostValidation } from '../validators/post';

const router = express.Router();

// POST /api/posts/create
router.post('/create', verifyTokenOnly, createPostValidation, validate, postController.createPost);

// GET /api/posts/all
router.get('/all', verifyTokenOptional, postController.getAllPosts);
router.get('/recent', verifyTokenOptional, postController.getRecentPosts);
router.get('/:id', verifyTokenOptional, postController.getPostById);
router.get('/:id/replies', verifyTokenOptional, postController.getReplies);
router.post('/:id/like', verifyTokenOnly, postController.toggleLike);
router.post('/:id/react', verifyTokenOnly, postController.toggleReaction);
router.put('/:id', verifyTokenOnly, updatePostValidation, validate, postController.updatePostById);
router.delete('/:id', verifyTokenOnly, postController.deletePostById);

export default router;
