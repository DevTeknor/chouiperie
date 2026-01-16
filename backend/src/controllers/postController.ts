import { Request, Response } from 'express';
import * as postService from '../services/postService';
import { User } from '../types';

export const createPost = async (req: Request, res: Response): Promise<any> => {
    let { title, content, imageIds, parentId } = req.body;
    
    const user = req.user as User;
    if (!user ||!user.user_id) {
         return res.status(401).json({ error: 'Unauthorized' });
    }
    const userId = user.user_id;

    if (!content) {
        return res.status(400).json({ error: 'Contenu est requis' });
    }

    // For replies, if title is missing, default it (as DB requires NOT NULL)
    if (parentId && !title) {
        title = 'Réponse';
    }

    if (!title) {
        return res.status(400).json({ error: 'Titre est requis pour un nouveau sujet' });
    }

    try {
        const postId = await postService.createPost(title, content, userId, imageIds || [], parentId || null);
        res.status(201).json({ message: 'Post créé OK', postId });
    } catch (error) {
        console.error('Erreur createPost:', error);
        res.status(500).json({ error: 'Erreur interne du serveur' });
    }
};

export const getAllPosts = async (req: Request, res: Response) => {
    try {
        const user = req.user as User;
        const currentUserId = user?.user_id || 0;
        const posts = await postService.getAllPosts(currentUserId);
        res.json(posts);
    } catch (error) {
        console.error('Erreur getAllPosts:', error);
        res.status(500).json({ error: 'Erreur interne du serveur' });
    }
};

export const getPostById = async (req: Request, res: Response): Promise<any> => {
    const postId = Number(req.params.id);
    const user = req.user as User;
    const currentUserId = user?.user_id || 0;

    console.log(`[getPostById] Request for id: ${postId}, currentUserId: ${currentUserId}`);

    try {
        const post = await postService.getPostById(postId, currentUserId);
        if (!post) {
            console.log(`[getPostById] Post ${postId} not found`);
            return res.status(404).json({ error: 'Post non trouvé' });
        }
        res.json(post);
    } catch (error) {
        console.error('Erreur getPostById:', error);
        res.status(500).json({ error: 'Erreur interne du serveur' });
    }
};

export const getReplies = async (req: Request, res: Response): Promise<any> => {
    const postId = Number(req.params.id);
    const user = req.user as User;
    const currentUserId = user?.user_id || 0;
    
    try {
        const replies = await postService.getReplies(postId, currentUserId);
        res.json(replies);
    } catch (error) {
        console.error('Erreur getReplies:', error);
        res.status(500).json({ error: 'Erreur Serveur' });
    }
};

export const toggleLike = async (req: Request, res: Response): Promise<any> => {
    const postId = Number(req.params.id);
    const user = req.user as User;
    if (!user || !user.user_id) return res.status(401).json({ error: 'Unauthorized' });
    
    try {
        const isLiked = await postService.toggleLike(postId, user.user_id);
        res.json({ isLiked });
    } catch (error) {
        console.error('Erreur toggleLike:', error);
        res.status(500).json({ error: 'Erreur Serveur' });
    }
};

export const getRecentPosts = async (req: Request, res: Response) => {
    try {
        const posts = await postService.getRecentPosts();
        return res.json(posts);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: 'Erreur serveur' });
    }
};

export const updatePostById = async (req: Request, res: Response): Promise<any> => {
    const postId = Number(req.params.id);
    const { title, content } = req.body;

    if (!title || !content) {
        return res.status(400).json({ error: 'Titre et contenu sont requis' });
    }

    try {
        const affectedRows = await postService.updatePostById(postId, title, content);
        if (affectedRows === 0) {
             return res.status(404).json({ error: 'Post non trouvé' });
        }
        res.json({ message: 'Post mis à jour avec succès' });
    } catch (error: any) {
        console.error('Erreur updatePost:', error);
        res.status(500).json({ error: 'Erreur interne du serveur' });
    }
};

export const deletePostById = async (req: Request, res: Response): Promise<any> => {
    const postId = Number(req.params.id);

    try {
        const result = await postService.deletePostById(postId);
        if (!result) {
            return res.status(404).json({ error: 'Post non trouvé' });
        }
        res.json({ message: 'Post supprimé avec succès' });
    } catch (error) {
        console.error('Erreur deletePost:', error);
        res.status(500).json({ error: 'Erreur interne du serveur' });
    }
};
