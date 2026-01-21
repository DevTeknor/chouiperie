import { Request, Response } from 'express';
import * as userService from '../services/userService';

// Assuming global declaration of Express.Request.user works

export const getCurrentUser = async (req: Request, res: Response): Promise<any> => {
    // req.user comes from auth middleware (JWT payload)
    const jwtUser = req.user;

    if (!jwtUser || !jwtUser.user_id)
        return res.status(404).json({ error: 'Utilisateur non trouvé' });

    try {
        // Fetch fresh data from DB
        const user = await userService.getUserById(jwtUser.user_id);
        
        if (!user) {
            return res.status(404).json({ error: 'Utilisateur non trouvé' });
        }

        const { password, ...safeUser } = user;
        res.json(safeUser);
    } catch (error) {
        console.error('Erreur getCurrentUser:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
};

export const getUserById = async (req: Request, res: Response): Promise<any> => {
    const userId = Number(req.params.id || req.params.userId);

    if (!userId) {
        return res.status(400).json({ error: 'ID utilisateur manquant' });
    }

    try {
        const user = await userService.getUserById(userId);

        if (!user) {
            return res.status(404).json({ error: 'Utilisateur non trouvé' });
        }

        // SECURITY: Remove password from response
        const { password, ...safeUser } = user;

        res.json(safeUser);
    } catch (error) {
        console.error('Erreur lors de la récupération du user:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
};

export const getAllUsers = async (req: Request, res: Response) => {
    try {
        const users = await userService.getAllUsers();
        // getAllUsers repository already excludes password, but let's be safe
        const safeUsers = users.map(u => {
            const { password, ...safe } = u;
            return safe;
        });
        res.json(safeUsers);
    } catch (error) {
        console.error(
            'Erreur lors de la récupération des utilisateurs:',
            error
        );
        res.status(500).json({ error: 'Erreur serveur' });
    }
};

export const createUser = async (req: Request, res: Response): Promise<any> => {
    const { firstname, lastname, email, password, roleId } = req.body;

    if (!firstname || !lastname || !email || !password || !roleId) {
        return res.status(400).json({ error: 'Tous les champs sont requis' });
    }

    try {
        const userId = await userService.createUser(
            firstname,
            lastname,
            email,
            password,
            roleId
        );

        res.status(201).json({
            message: 'Utilisateur créé avec succès',
            userId,
        });
    } catch (error: any) {
        console.error('Erreur lors de la création du user:', error);
        if (error.message === 'Email déjà utilisé') {
             return res.status(400).json({ error: 'Email déjà utilisé' });
        }
        res.status(500).json({ error: 'Erreur serveur' });
    }
};

export const updateUserById = async (req: Request, res: Response): Promise<any> => {
    const userId = Number(req.params.id || req.params.userId);
    const { firstname, lastname, email, password, roleId, bio, location } = req.body;
    
    // Auth User from Token
    const authUser = req.user as any; // Using any to avoid type hassle if User type incomplete here
    
    if (!userId) {
        return res.status(404).json({ error: 'Utilisateur non trouvé' });
    }

    // SECURITY: IDOR Check
    // Allow if: Own Profile OR Admin
    const isOwner = authUser && authUser.user_id === userId;
    const isAdmin = authUser && authUser.role === 'admin'; 

    if (!isOwner && !isAdmin) {
        return res.status(403).json({ error: 'Accès interdit (IDOR)' });
    }

    // SECURITY: Only Admin can update role
    const safeRoleId = isAdmin ? roleId : undefined;

    try {
        const updatedRows = await userService.updateUserById(
            userId,
            firstname,
            lastname,
            email,
            password, 
            safeRoleId,
            bio,
            location
        );

        if (updatedRows === null) {
             return res.status(404).json({ error: 'Utilisateur non trouvé' });
        }

        res.json({ message: 'Utilisateur mis à jour avec succès' });
    } catch (error: any) {
        console.error('Erreur lors de la mise à jour du user:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
};

export const uploadUserMedia = async (req: Request, res: Response): Promise<any> => {
    const userId = Number(req.params.id);
    const type = req.body.type as 'avatar' | 'banner';
    const file = req.file;

    const authUser = req.user as any;
    const isOwner = authUser && authUser.user_id === userId;
    const isAdmin = authUser && authUser.role === 'admin';

    if (!isOwner && !isAdmin) return res.status(403).json({ error: 'Accès interdit' });
    if (!file) return res.status(400).json({ error: 'Aucun fichier envoyé' });
    if (!type || !['avatar', 'banner'].includes(type)) return res.status(400).json({ error: 'Type invalide (avatar/banner)' });

    try {
        const url = await userService.updateUserMedia(userId, type, file);
        res.json({ message: 'Media mis à jour', url });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erreur serveur lors de l\'upload' });
    }
};

export const deleteUserById = async (req: Request, res: Response): Promise<any> => {
    const userId = Number(req.params.id || req.params.userId);

    // Auth User from Token
    const authUser = req.user as any;

    if (!userId) {
        return res.status(400).json({ error: 'ID utilisateur manquant' });
    }

    // SECURITY: IDOR Check
    const isOwner = authUser && authUser.user_id === userId;
    const isAdmin = authUser && authUser.role === 'admin'; 

    if (!isOwner && !isAdmin) {
        return res.status(403).json({ error: 'Accès interdit (IDOR)' });
    }

    try {
        const result = await userService.deleteUserById(userId);

        if (!result) {
            return res.status(404).json({ error: 'Utilisateur non trouvé' });
        }

        res.json({ message: 'Utilisateur supprimé avec succès' });
    } catch (error) {
        console.error('Erreur lors de la suppression du user:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
};

export const getProfile = async (req: Request, res: Response): Promise<any> => {
    const userId = Number(req.params.id);
    const currentUser = req.user as any;
    const currentUserId = currentUser?.user_id || 0;

    if (!userId) {
        return res.status(400).json({ error: 'ID utilisateur invalide' });
    }

    try {
        const userProfile = await userService.getPublicProfileById(userId);
        if (!userProfile) {
            return res.status(404).json({ error: 'Utilisateur non trouvé' });
        }

        const posts = await import('../services/postService').then(s => s.getPostsByUserId(userId, currentUserId));

        res.json({
            user: userProfile,
            posts
        });
    } catch (error) {
        console.error('Erreur getProfile:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
};
