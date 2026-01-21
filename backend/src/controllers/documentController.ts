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

        res.json(rows);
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
        if (mimetype === 'application/pdf') type = 'pdf';
        else if (mimetype.startsWith('image/')) type = 'image';
        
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
