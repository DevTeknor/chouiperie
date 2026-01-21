import path from 'path';
import fs from 'fs';
import multer from 'multer';
import { Request, Response, NextFunction } from 'express';

export default function makeDocumentUpload(subfolder: string) {
    const uploadDir = path.join(__dirname, '..', '..', 'uploads', subfolder);
    if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
    }

    const storage = multer.diskStorage({
        destination: (req, file, cb) => {
            cb(null, uploadDir);
        },
        filename: (req, file, cb) => {
            // Secure filename: timestamp + safe original name
            const timestamp = Date.now();
            const originalName = path.parse(file.originalname).name.replace(/[^a-z0-9]/gi, '_').toLowerCase();
            const extension = path.parse(file.originalname).ext.toLowerCase();
            cb(null, `${subfolder}-${timestamp}-${originalName}${extension}`);
        }
    });

    const upload = multer({
        storage,
        limits: { fileSize: 50 * 1024 * 1024 }, // 50MB limit
        fileFilter: (req, file, cb) => {
            // Accept common document types
            const allowedMimes = [
                'application/pdf', 
                'application/msword', 
                'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                'image/jpeg', 
                'image/png'
            ];
            // You can extend/simplify this list or remove it if you want to allow all
            // For now, let's be permissive or check extension if mimetype is ambiguous
            cb(null, true);
        },
    }).single('file');

    return (req: Request, res: Response, next: NextFunction) => {
        upload(req, res, (err: any) => {
            if (err) return res.status(400).json({ error: err.message });
            if (!req.file) return next();
            next();
        });
    };
}
