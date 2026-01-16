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
exports.deleteAgById = exports.getAgById = exports.getAllAg = exports.uploadAg = void 0;
const agService = __importStar(require("../services/agService"));
const uploadAg = async (req, res) => {
    const user = req.user;
    if (!user || !user.user_id) {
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
    }
    catch (err) {
        console.error('Erreur uploadAg controller:', err);
        return res.status(500).json({ error: 'Erreur interne du serveur' });
    }
};
exports.uploadAg = uploadAg;
const getAllAg = async (req, res) => {
    try {
        const reports = await agService.getAllAg();
        return res.json(reports);
    }
    catch (err) {
        console.error('Erreur getAllAg controller:', err);
        return res.status(500).json({ error: 'Erreur interne du serveur' });
    }
};
exports.getAllAg = getAllAg;
const getAgById = async (req, res) => {
    const agId = Number(req.params.id);
    try {
        const report = await agService.getAgById(agId);
        if (!report) {
            return res.status(404).json({ error: 'Rapport AG non trouvé' });
        }
        return res.json(report);
    }
    catch (err) {
        console.error('Erreur getAgById controller:', err);
        return res.status(500).json({ error: 'Erreur interne du serveur' });
    }
};
exports.getAgById = getAgById;
const deleteAgById = async (req, res) => {
    const agId = Number(req.params.id);
    try {
        const result = await agService.deleteAgById(agId);
        if (!result) {
            return res.status(404).json({ error: 'Rapport AG non trouvé' });
        }
        return res.json(result);
    }
    catch (err) {
        console.error('Erreur deleteAgById controller:', err);
        return res.status(500).json({ error: 'Erreur interne du serveur' });
    }
};
exports.deleteAgById = deleteAgById;
