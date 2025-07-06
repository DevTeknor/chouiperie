const path = require('path');
const fs = require('fs');
const multer = require('multer');

function makeUpload(subfolder) {
  // 1) Prépare le dossier, ex: uploads/ag ou uploads/images
  const uploadDir = path.join(__dirname, '..', 'uploads', subfolder);
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  // 2) Configure la stratégie diskStorage
  const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename:    (req, file, cb) => {
      const ext  = path.extname(file.originalname);
      const name = `${subfolder}-${Date.now()}${ext}`;
      cb(null, name);
    }
  });

  // 3) Retourne le middleware Multer configuré pour UN seul fichier "file"
  return multer({
    storage,
    limits: { fileSize: 20 * 1024 * 1024 } // 20 Mo max
  }).single('file');
};

module.exports = makeUpload;