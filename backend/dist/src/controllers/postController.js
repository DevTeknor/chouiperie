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
exports.deletePostById = exports.updatePostById = exports.getRecentPosts = exports.getPostById = exports.getAllPosts = exports.createPost = void 0;
const postService = __importStar(require("../services/postService"));
const createPost = async (req, res) => {
    const { title, content, imageIds } = req.body;
    // Assuming type augmentation or cast
    const user = req.user;
    if (!user || !user.user_id) {
        return res.status(401).json({ error: 'Unauthorized' });
    }
    const userId = user.user_id;
    if (!title || !content) {
        return res.status(400).json({ error: 'Titre et contenu sont requis' });
    }
    try {
        const postId = await postService.createPost(title, content, userId, imageIds || []);
        res.status(201).json({ message: 'Post créé OK, id :', postId });
    }
    catch (error) {
        console.error('Erreur createPost:', error);
        res.status(500).json({ error: 'Erreur interne du serveur' });
    }
};
exports.createPost = createPost;
const getAllPosts = async (req, res) => {
    try {
        const posts = await postService.getAllPosts();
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
    try {
        const post = await postService.getPostById(postId);
        if (!post) {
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
    if (!title || !content) {
        return res.status(400).json({ error: 'Titre et contenu sont requis' });
    }
    try {
        const affectedRows = await postService.updatePostById(postId, title, content);
        if (affectedRows === 0) {
            return res.status(404).json({ error: 'Post non trouvé' });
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
    try {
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
