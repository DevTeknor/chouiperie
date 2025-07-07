const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const authenticateToken = require('../middlewares/auth');
const imageController = require('../controllers/imageController');

// === Multer config avec sous-dossiers ===
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const now = new Date();
        const folder = path.join(
            __dirname,
            '..',
            'uploads',
            `${now.getFullYear()}`,
            `${now.getMonth() + 1}`
        );
        fs.mkdirSync(folder, { recursive: true });
        cb(null, folder);
    },
    filename: (req, file, cb) => {
        const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
        const ext = path.extname(file.originalname);
        cb(null, unique + ext);
    },
});
const upload = multer({ storage });

// POST /api/images/upload
router.post(
    '/upload',
    authenticateToken,
    upload.single('image'),
    imageController.uploadImage
);

// GET /api/images/recent
router.get('/recent', authenticateToken, imageController.getRecentImages);

// GET /api/images/:id
router.get('/:id', authenticateToken, imageController.getImageById);

module.exports = router;
