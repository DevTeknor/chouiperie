const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');

// POST /api/posts/create
router.post('/create', postController.createPost);

// GET /api/posts/all
router.get('/all', postController.getAllPosts);

// GET /api/posts/recent
router.get('/recent', postController.getRecentPosts);

// GET /api/posts/:id
router.get('/:id', postController.getPostById);

// PUT /api/posts/:id
router.put('/:id', postController.updatePostById);

// DELETE /api/posts/:id
router.delete('/:id', postController.deletePostById);

module.exports = router;