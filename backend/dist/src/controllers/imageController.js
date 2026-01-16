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
exports.getRecentImages = exports.getImageById = exports.uploadImages = void 0;
const imageService = __importStar(require("../services/imageService"));
const uploadImages = async (req, res) => {
    try {
        // Multer adds 'files' or 'file' to req
        const files = req.files;
        if (!files || files.length === 0) {
            return res.status(400).json({ error: 'Aucun fichier envoyé' });
        }
        let meta = [];
        const rawMeta = Array.isArray(req.body.meta)
            ? req.body.meta[0]
            : req.body.meta;
        if (rawMeta) {
            try {
                meta = JSON.parse(rawMeta);
            }
            catch (e) {
                return res.status(400).json({ error: 'Meta JSON invalide' });
            }
        }
        if (meta.length && meta.length !== files.length) {
            return res
                .status(400)
                .json({ error: 'Meta et fichiers ont des tailles différentes' });
        }
        const user = req.user;
        if (!user || !user.user_id)
            return res.status(401).json({ error: 'Unauthorized' });
        const result = await imageService.uploadImages(user.user_id, files, meta);
        res.status(201).json(result);
    }
    catch (err) {
        console.error('Erreur controller uploadImages:', err);
        res.status(500).json({ error: err.message || 'Erreur serveur' });
    }
};
exports.uploadImages = uploadImages;
const getImageById = async (req, res) => {
    try {
        const imageId = Number(req.params.id);
        const flux = await imageService.getImageStream(imageId);
        flux.pipe(res);
    }
    catch (err) {
        console.error('Erreur controller getImageById:', err);
        if (err.code === 'NOT_FOUND') {
            return res.status(404).send('Image introuvable');
        }
        res.status(500).send('Erreur serveur');
    }
};
exports.getImageById = getImageById;
const getRecentImages = async (req, res) => {
    try {
        const offset = parseInt(req.query.offset || '0', 10);
        const limit = parseInt(req.query.limit || '12', 10);
        const year = req.query.year ? parseInt(req.query.year, 10) : null;
        const month = req.query.month ? parseInt(req.query.month, 10) : null;
        const search = req.query.search
            ? String(req.query.search).trim().toLowerCase()
            : '';
        const images = await imageService.getRecentImages(Number.isNaN(limit) ? 12 : limit, Number.isNaN(offset) ? 0 : offset, {
            search,
            year: Number.isNaN(year) ? null : year,
            month: Number.isNaN(month) ? null : month,
        });
        res.status(200).json(images);
    }
    catch (err) {
        console.error('Erreur controller getRecentImages:', err);
        res.status(500).json({ error: 'Erreur serveur' });
    }
};
exports.getRecentImages = getRecentImages;
