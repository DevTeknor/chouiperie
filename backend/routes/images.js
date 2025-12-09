const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const authenticateToken = require('../middlewares/auth');
const imageController = require('../controllers/imageController');

// === Multer config avec sous-dossiers ===
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 Mo
const MAX_FILES = 100;
const allowedMime = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];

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
const upload = multer({
    storage,
    limits: { fileSize: MAX_FILE_SIZE, files: MAX_FILES },
    fileFilter: (req, file, cb) => {
        if (!allowedMime.includes(file.mimetype)) {
            return cb(new Error('Type de fichier non autorisé'));
        }
        cb(null, true);
    },
});

// POST /api/images/upload (multi-fichiers)
router.post(
    '/upload',
    authenticateToken,
    upload.array('images', MAX_FILES),
    imageController.uploadImages
);

// GET /api/images/recent
router.get('/recent', authenticateToken, imageController.getRecentImages);

// GET /api/images/:id
router.get('/:id', authenticateToken, imageController.getImageById);

module.exports = router;
