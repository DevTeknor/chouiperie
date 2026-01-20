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
exports.markAllAsRead = exports.markAsRead = exports.getNotifications = void 0;
const notificationService = __importStar(require("../services/notificationService"));
const getNotifications = async (req, res) => {
    try {
        const user = req.user;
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
    }
    catch (error) {
        console.error('Erreur getNotifications:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
};
exports.getNotifications = getNotifications;
const markAsRead = async (req, res) => {
    const userId = req.user.user_id;
    const notificationId = Number(req.params.id);
    try {
        await notificationService.markAsRead(notificationId, userId);
        res.json({ success: true });
    }
    catch (error) {
        console.error('Erreur markAsRead:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
};
exports.markAsRead = markAsRead;
const markAllAsRead = async (req, res) => {
    const userId = req.user.user_id;
    try {
        await notificationService.markAllAsRead(userId);
        res.json({ success: true });
    }
    catch (error) {
        console.error('Erreur markAllAsRead:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
};
exports.markAllAsRead = markAllAsRead;
