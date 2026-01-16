import { Request, Response } from 'express';
import * as agService from '../services/agService';
import { User } from '../types';

export const uploadAg = async (req: Request, res: Response): Promise<any> => {
    const user = req.user as User;
    if (!user ||!user.user_id) {
        return res.status(401).json({ error: 'Utilisateur non authentifié' });
    }
    const userId = user.user_id;

    if (!req.file) {
        return res.status(400).json({ error: 'Fichier requis' });
    }

    const fileUrl = `/uploads/ag/${req.file.filename}`;

    try {
        const name = req.file.filename;

        const reportId = await agService.uploadAg(fileUrl, userId, name);
        return res
            .status(201)
            .json({
                message: 'Rapport AG créé avec succès',
                reportId,
                fileUrl,
            });
    } catch (err) {
        console.error('Erreur uploadAg controller:', err);
        return res.status(500).json({ error: 'Erreur interne du serveur' });
    }
};

export const getAllAg = async (req: Request, res: Response): Promise<any> => {
    try {
        const reports = await agService.getAllAg();
        return res.json(reports);
    } catch (err) {
        console.error('Erreur getAllAg controller:', err);
        return res.status(500).json({ error: 'Erreur interne du serveur' });
    }
};

export const getAgById = async (req: Request, res: Response): Promise<any> => {
    const agId = Number(req.params.id);

    try {
        const report = await agService.getAgById(agId);
        if (!report) {
            return res.status(404).json({ error: 'Rapport AG non trouvé' });
        }
        return res.json(report);
    } catch (err) {
        console.error('Erreur getAgById controller:', err);
        return res.status(500).json({ error: 'Erreur interne du serveur' });
    }
};

export const deleteAgById = async (req: Request, res: Response): Promise<any> => {
    const agId = Number(req.params.id);

    try {
        const result = await agService.deleteAgById(agId);
        if (!result) {
            return res.status(404).json({ error: 'Rapport AG non trouvé' });
        }
        return res.json(result);
    } catch (err) {
        console.error('Erreur deleteAgById controller:', err);
        return res.status(500).json({ error: 'Erreur interne du serveur' });
    }
};
