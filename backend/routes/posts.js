const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');

// POST /api/posts/create
router.post('/create', postController.createPost);

// GET /api/posts/all
router.get('/all', postController.getAllPosts);

// GET /api/post/:id
router.get('/:id', postController.getPostById);

// PUT /api/post/:id
router.put('/:id', postController.updatePostById);

// DELETE /api/post/:id
router.delete('/:id', postController.deletePostById);

module.exports = router;