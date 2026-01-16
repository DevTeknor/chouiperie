"use strict";
const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const authenticateToken = require('../middlewares/auth');
// POST /api/posts/create
router.post('/create', authenticateToken, postController.createPost);
// GET /api/posts/all
router.get('/all', authenticateToken, postController.getAllPosts);
// GET /api/posts/recent
router.get('/recent', authenticateToken, postController.getRecentPosts);
// GET /api/posts/:id
router.get('/:id', authenticateToken, postController.getPostById);
// PUT /api/posts/:id
router.put('/:id', authenticateToken, postController.updatePostById);
// DELETE /api/posts/:id
router.delete('/:id', authenticateToken, postController.deletePostById);
module.exports = router;
