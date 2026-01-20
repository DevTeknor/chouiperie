
import { Request, Response } from 'express';
import * as notificationService from '../services/notificationService';

export const getNotifications = async (req: Request, res: Response) => {
    try {
        const user = req.user as any;
        console.log('DEBUG: req.user:', JSON.stringify(user));
        
        if (!user) {
            console.error('DEBUG: User object is missing in request');
            res.status(401).json({ error: 'Non authentifié' });
            return;
        }

        const userId = user.user_id || user.userId || user.id; // Handle possible casings
        
        if (!userId) {
            console.error('DEBUG: User ID missing in req.user object', user);
            res.status(400).json({ error: 'ID utilisateur manquant' });
            return;
        }

        console.log('Fetching notifications for user:', userId);
        const notifications = await notificationService.getNotifications(userId);
        res.json(notifications);
    } catch (error) {
        console.error('Erreur getNotifications:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }

};

export const markAsRead = async (req: Request, res: Response) => {
    const userId = (req.user as any).user_id;
    const notificationId = Number(req.params.id);

    try {
        await notificationService.markAsRead(notificationId, userId);
        res.json({ success: true });
    } catch (error) {
        console.error('Erreur markAsRead:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
};

export const markAllAsRead = async (req: Request, res: Response) => {
    const userId = (req.user as any).user_id;

    try {
        await notificationService.markAllAsRead(userId);
        res.json({ success: true });
    } catch (error) {
        console.error('Erreur markAllAsRead:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
};
