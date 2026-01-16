"use strict";
const agService = require('../services/agService');
exports.uploadAg = async (req, res) => {
    const userId = req.user.userId;
    if (!userId) {
        return res.status(401).json({ error: 'Utilisateur non authentifié' });
    }
    if (!req.file) {
        return res.status(400).json({ error: 'Fichier requis' });
    }
    const fileUrl = `/uploads/ag/${req.file.filename}`;
    try {
        const reportId = await agService.uploadAg(fileUrl, userId);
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
exports.getAllAg = async (req, res) => {
    try {
        const reports = await agService.getAllAg();
        return res.json(reports);
    }
    catch (err) {
        console.error('Erreur getAllAg controller:', err);
        return res.status(500).json({ error: 'Erreur interne du serveur' });
    }
};
exports.getAgById = async (req, res) => {
    const agId = req.params.id;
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
exports.deleteAgById = async (req, res) => {
    const agId = req.params.id;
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
