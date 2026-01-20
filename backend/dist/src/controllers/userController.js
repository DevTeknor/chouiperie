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
exports.getProfile = exports.deleteUserById = exports.updateUserById = exports.createUser = exports.getAllUsers = exports.getUserById = exports.getCurrentUser = void 0;
const userService = __importStar(require("../services/userService"));
// Assuming global declaration of Express.Request.user works
const getCurrentUser = (req, res) => {
    // req.user comes from auth middleware
    const user = req.user;
    if (!user || !user.user_id)
        return res.status(404).json({ error: 'Utilisateur non trouvé' });
    const { user_id, firstname, lastname, email, role, level } = user;
    res.json({ user_id, firstname, lastname, email, role, level });
};
exports.getCurrentUser = getCurrentUser;
const getUserById = async (req, res) => {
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
    }
    catch (error) {
        console.error('Erreur lors de la récupération du user:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
};
exports.getUserById = getUserById;
const getAllUsers = async (req, res) => {
    try {
        const users = await userService.getAllUsers();
        // getAllUsers repository already excludes password, but let's be safe
        const safeUsers = users.map(u => {
            const { password, ...safe } = u;
            return safe;
        });
        res.json(safeUsers);
    }
    catch (error) {
        console.error('Erreur lors de la récupération des utilisateurs:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
};
exports.getAllUsers = getAllUsers;
const createUser = async (req, res) => {
    const { firstname, lastname, email, password, roleId } = req.body;
    if (!firstname || !lastname || !email || !password || !roleId) {
        return res.status(400).json({ error: 'Tous les champs sont requis' });
    }
    try {
        const userId = await userService.createUser(firstname, lastname, email, password, roleId);
        res.status(201).json({
            message: 'Utilisateur créé avec succès',
            userId,
        });
    }
    catch (error) {
        console.error('Erreur lors de la création du user:', error);
        if (error.message === 'Email déjà utilisé') {
            return res.status(400).json({ error: 'Email déjà utilisé' });
        }
        res.status(500).json({ error: 'Erreur serveur' });
    }
};
exports.createUser = createUser;
const updateUserById = async (req, res) => {
    const userId = Number(req.params.id || req.params.userId);
    const { firstname, lastname, email, password, roleId } = req.body;
    // Auth User from Token
    const authUser = req.user; // Using any to avoid type hassle if User type incomplete here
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
    try {
        const updatedRows = await userService.updateUserById(userId, firstname, lastname, email, password, roleId);
        if (updatedRows === null) {
            return res.status(404).json({ error: 'Utilisateur non trouvé ou pas de changement' });
        }
        res.json({ message: 'Utilisateur mis à jour avec succès' });
    }
    catch (error) {
        console.error('Erreur lors de la mise à jour du user:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
};
exports.updateUserById = updateUserById;
const deleteUserById = async (req, res) => {
    const userId = Number(req.params.id || req.params.userId);
    // Auth User from Token
    const authUser = req.user;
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
    }
    catch (error) {
        console.error('Erreur lors de la suppression du user:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
};
exports.deleteUserById = deleteUserById;
const getProfile = async (req, res) => {
    const userId = Number(req.params.id);
    const currentUser = req.user;
    const currentUserId = currentUser?.user_id || 0;
    if (!userId) {
        return res.status(400).json({ error: 'ID utilisateur invalide' });
    }
    try {
        const userProfile = await userService.getPublicProfileById(userId);
        if (!userProfile) {
            return res.status(404).json({ error: 'Utilisateur non trouvé' });
        }
        const posts = await Promise.resolve().then(() => __importStar(require('../services/postService'))).then(s => s.getPostsByUserId(userId, currentUserId));
        res.json({
            user: userProfile,
            posts
        });
    }
    catch (error) {
        console.error('Erreur getProfile:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
};
exports.getProfile = getProfile;
