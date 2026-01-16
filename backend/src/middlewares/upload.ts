import path from 'path';
import fs from 'fs';
import multer from 'multer';
import sharp from 'sharp';
import { Request, Response, NextFunction } from 'express';

export default function makeUpload(subfolder: string) {
    // Adjust path: src/middlewares -> src -> backend -> uploads
    const uploadDir = path.join(__dirname, '..', '..', 'uploads', subfolder);
    if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
    }

    // Utilisation de memoryStorage pour traiter l'image avec Sharp AVANT de l'écrire sur le disque
    const storage = multer.memoryStorage();

    const upload = multer({
        storage,
        limits: { fileSize: 20 * 1024 * 1024 }, // On accepte 20Mo en entrée, mais on compressera
        fileFilter: (req: Request, file, cb) => {
            // Premier filtre basique sur le mimetype
            if (file.mimetype.startsWith('image/')) {
                cb(null, true);
            } else {
                cb(new Error('Seules les images sont autorisées'));
            }
        },
    }).single('file');

    // Middleware wrapper pour intégrer Sharp
    return (req: Request, res: Response, next: NextFunction) => {
        upload(req, res, async (err: any) => {
            if (err) return res.status(400).json({ error: err.message });
            if (!req.file) return next(); // Pas de fichier, on continue (le controlleur gère l'erreur si requis)

            try {
                // Nom de fichier final sécurisé
                const timestamp = Date.now();
                const originalName = path.parse(req.file.originalname).name.replace(/[^a-z0-9]/gi, '_').toLowerCase();
                const filename = `${subfolder}-${timestamp}-${originalName}.webp`; // Conversion forcée en WebP
                const outputPath = path.join(uploadDir, filename);

                // Traitement avec Sharp
                // 1. Resize: max 1920px de large (garde le ratio)
                // 2. WebP: haute compression sans perte visuelle majeure (quality 80)
                // 3. Auto-rotate: gère l'orientation EXIF des photos de téléphone
                await sharp(req.file.buffer)
                    .rotate() 
                    .resize({ width: 1920, withoutEnlargement: true })
                    .webp({ quality: 80 })
                    .toFile(outputPath);

                // On met à jour req.file pour que le controller utilise le nouveau fichier
                req.file.path = outputPath;
                req.file.filename = filename;
                req.file.mimetype = 'image/webp';
                
                next();
            } catch (sharpError: any) {
                console.error('Erreur Sharp:', sharpError);
                return res.status(500).json({ error: 'Erreur lors du traitement de l\'image' });
            }
        });
    };
}
