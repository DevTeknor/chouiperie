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
        const safeSearch = req.query.search;
        const search = typeof safeSearch === 'string' ? safeSearch.trim().toLowerCase() : '';

        const safeYear = req.query.year;
        const year = typeof safeYear === 'string' ? parseInt(safeYear, 10) : null;

        const safeMonth = req.query.month;
        const month = typeof safeMonth === 'string' ? parseInt(safeMonth, 10) : null;
        const user = req.user as User;
        const currentUserId = user ? user.user_id : 0;

        const images = await imageService.getRecentImages(
            Number.isNaN(limit) ? 12 : limit,
            Number.isNaN(offset) ? 0 : offset,
            {
                search,
                year: Number.isNaN(year) ? null : year,
                month: Number.isNaN(month) ? null : month,
            },
            currentUserId
        );
        res.status(200).json(images);
    } catch (err: any) {
        console.error('Erreur controller getRecentImages:', err);
        res.status(500).json({ error: 'Erreur serveur' });
    }
};

export const toggleReaction = async (req: Request, res: Response) => {
    try {
        const imageId = parseInt(String(req.params.id), 10);
        const { reaction } = req.body;
        const user = req.user as User;

        if (!reaction) return res.status(400).json({ error: 'Reaction manquante' });
        if (!user || !user.user_id) return res.status(401).json({ error: 'Unauthorized' });

        await imageService.toggleReaction(user.user_id, imageId, reaction);
        res.status(200).json({ success: true });
    } catch (err: any) {
        console.error('Erreur controller toggleReaction:', err);
        res.status(500).json({ error: 'Erreur serveur' });
    }
};
