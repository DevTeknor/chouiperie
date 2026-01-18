"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.deletePostById = exports.updatePostById = exports.getRecentPosts = exports.toggleLike = exports.getReplies = exports.getPostById = exports.getAllPosts = exports.createPost = void 0;
const postService = __importStar(require("../services/postService"));
const createPost = async (req, res) => {
    let { title, content, imageIds, parentId } = req.body;
    const user = req.user;
    if (!user || !user.user_id) {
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
    }
    catch (error) {
        console.error('Erreur createPost:', error);
        res.status(500).json({ error: 'Erreur interne du serveur' });
    }
};
exports.createPost = createPost;
const getAllPosts = async (req, res) => {
    try {
        const user = req.user;
        const currentUserId = user?.user_id || 0;
        const posts = await postService.getAllPosts(currentUserId);
        res.json(posts);
    }
    catch (error) {
        console.error('Erreur getAllPosts:', error);
        res.status(500).json({ error: 'Erreur interne du serveur' });
    }
};
exports.getAllPosts = getAllPosts;
const getPostById = async (req, res) => {
    const postId = Number(req.params.id);
    const user = req.user;
    const currentUserId = user?.user_id || 0;
    console.log(`[getPostById] Request for id: ${postId}, currentUserId: ${currentUserId}`);
    try {
        const post = await postService.getPostById(postId, currentUserId);
        if (!post) {
            console.log(`[getPostById] Post ${postId} not found`);
            return res.status(404).json({ error: 'Post non trouvé' });
        }
        res.json(post);
    }
    catch (error) {
        console.error('Erreur getPostById:', error);
        res.status(500).json({ error: 'Erreur interne du serveur' });
    }
};
exports.getPostById = getPostById;
const getReplies = async (req, res) => {
    const postId = Number(req.params.id);
    const user = req.user;
    const currentUserId = user?.user_id || 0;
    try {
        const replies = await postService.getReplies(postId, currentUserId);
        res.json(replies);
    }
    catch (error) {
        console.error('Erreur getReplies:', error);
        res.status(500).json({ error: 'Erreur Serveur' });
    }
};
exports.getReplies = getReplies;
const toggleLike = async (req, res) => {
    const postId = Number(req.params.id);
    const user = req.user;
    if (!user || !user.user_id)
        return res.status(401).json({ error: 'Unauthorized' });
    try {
        const isLiked = await postService.toggleLike(postId, user.user_id);
        res.json({ isLiked });
    }
    catch (error) {
        console.error('Erreur toggleLike:', error);
        res.status(500).json({ error: 'Erreur Serveur' });
    }
};
exports.toggleLike = toggleLike;
const getRecentPosts = async (req, res) => {
    try {
        const posts = await postService.getRecentPosts();
        return res.json(posts);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ error: 'Erreur serveur' });
    }
};
exports.getRecentPosts = getRecentPosts;
const updatePostById = async (req, res) => {
    const postId = Number(req.params.id);
    const { title, content } = req.body;
    const user = req.user; // Cast to access user_id and role
    if (!title || !content) {
        return res.status(400).json({ error: 'Titre et contenu sont requis' });
    }
    try {
        // SECURITY: Check ownership
        const existingPost = await postService.getPostById(postId, user.user_id);
        if (!existingPost) {
            return res.status(404).json({ error: 'Post non trouvé' });
        }
        const isOwner = existingPost.user_id === user.user_id;
        const isAdmin = user.role === 'admin';
        if (!isOwner && !isAdmin) {
            return res.status(403).json({ error: 'Accès interdit: Modifications réservées à l\'auteur' });
        }
        const affectedRows = await postService.updatePostById(postId, title, content);
        if (affectedRows === 0) {
            return res.status(404).json({ error: 'Post non trouvé ou pas de changement' });
        }
        res.json({ message: 'Post mis à jour avec succès' });
    }
    catch (error) {
        console.error('Erreur updatePost:', error);
        res.status(500).json({ error: 'Erreur interne du serveur' });
    }
};
exports.updatePostById = updatePostById;
const deletePostById = async (req, res) => {
    const postId = Number(req.params.id);
    const user = req.user;
    try {
        // SECURITY: Check ownership
        // Note: passing user.user_id to getPostById is for 'is_liked_by_me', irrelevant here but required
        const existingPost = await postService.getPostById(postId, user.user_id);
        if (!existingPost) {
            return res.status(404).json({ error: 'Post non trouvé' });
        }
        const isOwner = existingPost.user_id === user.user_id;
        const isAdmin = user.role === 'admin';
        if (!isOwner && !isAdmin) {
            return res.status(403).json({ error: 'Accès interdit: Suppression réservée à l\'auteur' });
        }
        const result = await postService.deletePostById(postId);
        if (!result) {
            return res.status(404).json({ error: 'Post non trouvé' });
        }
        res.json({ message: 'Post supprimé avec succès' });
    }
    catch (error) {
        console.error('Erreur deletePost:', error);
        res.status(500).json({ error: 'Erreur interne du serveur' });
    }
};
exports.deletePostById = deletePostById;
