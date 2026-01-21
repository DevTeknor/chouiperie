import { Request, Response } from 'express';
import db from '../db';
import logger from '../services/logger';

export const getAllDocuments = async (req: Request, res: Response) => {
    try {
        const [rows] = await db.query(`
            SELECT 
                d.document_id,
                d.title,
                d.type,
                d.file_url,
                d.uploaded_at,
                d.user_id,
                u.firstname,
                u.lastname
            FROM documents d
            LEFT JOIN users u ON d.user_id = u.user_id
            ORDER BY d.uploaded_at DESC
        `);

        // Attach file size from disk
        const documents = (rows as any[]).map(doc => {
            try {
                const absolutePath = path.resolve(__dirname, '../../', doc.file_url);
                if (fs.existsSync(absolutePath)) {
                    const stats = fs.statSync(absolutePath);
                    return { ...doc, size: stats.size };
                }
                return { ...doc, size: 0 };
            } catch (e) {
                return { ...doc, size: 0 };
            }
        });

        res.json(documents);
    } catch (error) {
        logger.error('Error fetching documents:', error);
        res.status(500).json({ message: 'Erreur lors de la récupération des documents' });
    }
};

export const uploadDocument = async (req: Request, res: Response) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'Aucun fichier fourni' });
        }

        const { filename, originalname, mimetype } = req.file;
        // Authenticate middleware guarantees user is present, but for TS we check or cast
        const user = (req as any).user; 
        const userId = user?.user_id;

        if (!userId) {
            return res.status(401).json({ message: 'Non autorisé' });
        }

        // Determine type
        let type = 'doc';
        const ext = path.extname(originalname).toLowerCase();

        if (mimetype === 'application/pdf') type = 'pdf';
        else if (mimetype.startsWith('image/')) type = 'image';
        else if (['.doc', '.docx'].includes(ext)) type = 'doc';
        else if (['.xls', '.xlsx'].includes(ext)) type = 'xls';
        else if (['.ppt', '.pptx'].includes(ext)) type = 'ppt';
        else if (['.zip', '.rar', '.7z'].includes(ext)) type = 'zip';
        else if (['.txt', '.log'].includes(ext)) type = 'txt';
        
        // Construct file URL (relative to server root / public)
        const fileUrl = `uploads/docs/${filename}`;

        const [result] = await db.query(
            'INSERT INTO documents (title, type, file_url, user_id, uploaded_at) VALUES (?, ?, ?, ?, NOW())',
            [originalname, type, fileUrl, userId]
        );

        // Fetch the created document to return it
        const [newDoc] = await db.query(
            `SELECT d.*, u.firstname, u.lastname 
             FROM documents d 
             LEFT JOIN users u ON d.user_id = u.user_id 
             WHERE d.document_id = ?`,
            [(result as any).insertId]
        );

        res.status(201).json((newDoc as any[])[0]);

    } catch (error) {
        logger.error('Error uploading document:', error);
        res.status(500).json({ message: 'Erreur lors de l\'upload du document' });
    }
};

import path from 'path';
import fs from 'fs';
import { convertToPdf } from '../services/converter';

export const previewDocument = async (req: Request, res: Response) => {
    try {
        const documentId = req.params.id;
        
        // 1. Fetch document info
        const [rows] = await db.query(
            'SELECT * FROM documents WHERE document_id = ?', 
            [documentId]
        );
        const docs = rows as any[];
        
        if (docs.length === 0) {
            return res.status(404).json({ message: 'Document non trouvé' });
        }
        
        const doc = docs[0];
        // file_url is like "uploads/docs/foo.docx"
        // We need absolute path for LibreOffice
        const absoluteFilePath = path.resolve(__dirname, '../../', doc.file_url);
        
        if (!fs.existsSync(absoluteFilePath)) {
            logger.error(`File not found on disk: ${absoluteFilePath}`);
            return res.status(404).json({ message: 'Fichier physique introuvable' });
        }

        const extension = path.extname(doc.file_url).toLowerCase();
        
        // 2. Identify strategy
        // Native viewable formats: send directly
        if (['.pdf', '.jpg', '.jpeg', '.png', '.gif', '.webp', '.txt'].includes(extension)) {
            return res.sendFile(absoluteFilePath);
        }
        
        // Convertible formats: doc, docx, ppt, pptx, xls, xlsx, odt, odp, ods
        if (['.doc', '.docx', '.ppt', '.pptx', '.xls', '.xlsx', '.odt', '.odp', '.ods'].includes(extension)) {
            const previewsDir = path.resolve(__dirname, '../../uploads/previews');
            
            // Ensure directory exists (redundant with Dockerfile but safe)
            if (!fs.existsSync(previewsDir)) {
                fs.mkdirSync(previewsDir, { recursive: true });
            }

            try {
                const pdfPath = await convertToPdf(absoluteFilePath, previewsDir);
                // Send the generated PDF
                // We use inline disposition to view in browser
                return res.sendFile(pdfPath);
            } catch (err) {
                logger.error('Conversion failed', err);
                return res.status(500).json({ message: 'Erreur lors de la conversion du document' });
            }
        }

        // Neither viewable nor convertible
        return res.status(415).json({ message: 'Format non visualisable' });

    } catch (error) {
        logger.error('Error previewing document:', error);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

export const deleteDocument = async (req: Request, res: Response) => {
    try {
        const documentId = req.params.id;
        // Authenticate middleware guarantees user is present
        const user = (req as any).user;
        const userId = user?.user_id;
        const userRole = user?.role;

        // 1. Fetch document to check ownership and get file path
        const [rows] = await db.query(
            'SELECT * FROM documents WHERE document_id = ?',
            [documentId]
        );
        const docs = rows as any[];

        if (docs.length === 0) {
            return res.status(404).json({ message: 'Document non trouvé' });
        }

        const doc = docs[0];

        // 2. Check permissions: Owner OR Admin
        if (doc.user_id !== userId && userRole !== 'admin') {
            return res.status(403).json({ message: 'Non autorisé à supprimer ce document' });
        }

        // 3. Delete file from disk
        const absoluteFilePath = path.resolve(__dirname, '../../', doc.file_url);
        if (fs.existsSync(absoluteFilePath)) {
            try {
                fs.unlinkSync(absoluteFilePath);
            } catch (err) {
                logger.error(`Error deleting file from disk: ${absoluteFilePath}`, err);
            }
        }

        // 4. Delete from DB
        await db.query('DELETE FROM documents WHERE document_id = ?', [documentId]);

        res.json({ message: 'Document supprimé avec succès' });

    } catch (error) {
        logger.error('Error deleting document:', error);
        res.status(500).json({ message: 'Erreur lors de la suppression du document' });
    }
};
