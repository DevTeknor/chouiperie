import { Request, Response } from 'express';
import * as imageService from '../services/imageService';
import { User } from '../types';

export const uploadImages = async (req: Request, res: Response): Promise<any> => {
    try {
        // Multer adds 'files' or 'file' to req
        const files = req.files as Express.Multer.File[];
        
        if (!files || files.length === 0) {
            return res.status(400).json({ error: 'Aucun fichier envoyé' });
        }
        let meta: any[] = [];
        const rawMeta = Array.isArray(req.body.meta)
            ? req.body.meta[0]
            : req.body.meta;
        if (rawMeta) {
            try {
                meta = JSON.parse(rawMeta);
            } catch (e) {
                return res.status(400).json({ error: 'Meta JSON invalide' });
            }
        }
        if (meta.length && meta.length !== files.length) {
            return res
                .status(400)
                .json({ error: 'Meta et fichiers ont des tailles différentes' });
        }

        const user = req.user as User; 
        if (!user || !user.user_id) return res.status(401).json({ error: 'Unauthorized' });

        const result = await imageService.uploadImages(
            user.user_id,
            files,
            meta
        );
        res.status(201).json(result);
    } catch (err: any) {
        console.error('Erreur controller uploadImages:', err);
        res.status(500).json({ error: err.message || 'Erreur serveur' });
    }
};

export const getImageById = async (req: Request, res: Response) => {
    try {
        const imageId = Number(req.params.id);
        const flux = await imageService.getImageStream(imageId);
        flux.pipe(res);
    } catch (err: any) {
        console.error('Erreur controller getImageById:', err);
        if (err.code === 'NOT_FOUND') {
            return res.status(404).send('Image introuvable');
        }
        res.status(500).send('Erreur serveur');
    }
};

export const getRecentImages = async (req: Request, res: Response) => {
    try {
        const offset = parseInt(req.query.offset as string || '0', 10);
        const limit = parseInt(req.query.limit as string || '12', 10);
        const year = req.query.year ? parseInt(req.query.year as string, 10) : null;
        const month = req.query.month ? parseInt(req.query.month as string, 10) : null;
        const search = req.query.search
            ? String(req.query.search).trim().toLowerCase()
            : '';
        const images = await imageService.getRecentImages(
            Number.isNaN(limit) ? 12 : limit,
            Number.isNaN(offset) ? 0 : offset,
            {
                search,
                year: Number.isNaN(year) ? null : year,
                month: Number.isNaN(month) ? null : month,
            }
        );
        res.status(200).json(images);
    } catch (err) {
        console.error('Erreur controller getRecentImages:', err);
        res.status(500).json({ error: 'Erreur serveur' });
    }
};
