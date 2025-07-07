const path = require('path');
const fs = require('fs');
const multer = require('multer');

function makeUpload(subfolder) {
    const uploadDir = path.join(__dirname, '..', 'uploads', subfolder);
    if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
    }

    const storage = multer.diskStorage({
        destination: (req, file, cb) => cb(null, uploadDir),
        filename: (req, file, cb) => {
            const ext = path.extname(file.originalname);
            const name = `${subfolder}-${ext}`;
            cb(null, name);
        },
    });

    return multer({
        storage,
        limits: { fileSize: 20 * 1024 * 1024 }, // 20 Mo max
    }).single('file');
}

module.exports = makeUpload;
