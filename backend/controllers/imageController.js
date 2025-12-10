const imageService = require('../services/imageService');

exports.uploadImages = async (req, res) => {
    try {
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ error: 'Aucun fichier envoyé' });
        }
        let meta = [];
        const rawMeta = Array.isArray(req.body.meta)
            ? req.body.meta[0]
            : req.body.meta;
        if (rawMeta) {
            try {
                meta = JSON.parse(rawMeta);
            } catch (e) {
                return res.status(400).json({ error: 'Meta JSON invalide' });
            }
        }
        if (meta.length && meta.length !== req.files.length) {
            return res
                .status(400)
                .json({ error: 'Meta et fichiers ont des tailles différentes' });
        }

        const result = await imageService.uploadImages(
            req.user.userId,
            req.files,
            meta
        );
        res.status(201).json(result);
    } catch (err) {
        console.error('Erreur controller uploadImages:', err);
        res.status(500).json({ error: err.message || 'Erreur serveur' });
    }
};

exports.getImageById = async (req, res) => {
    try {
        const flux = await imageService.getImageById(req.params.id);
        flux.pipe(res);
    } catch (err) {
        console.error('Erreur controller getImageById:', err);
        if (err.code === 'NOT_FOUND') {
            return res.status(404).send('Image introuvable');
        }
        res.status(500).send('Erreur serveur');
    }
};

exports.getRecentImages = async (req, res) => {
    try {
        const offset = parseInt(req.query.offset || '0', 10);
        const limit = parseInt(req.query.limit || '12', 10);
        const year = req.query.year ? parseInt(req.query.year, 10) : null;
        const month = req.query.month ? parseInt(req.query.month, 10) : null;
        const search = req.query.search
            ? String(req.query.search).trim().toLowerCase()
            : '';
        const images = await imageService.getRecentImages(
            Number.isNaN(limit) ? 12 : limit,
            Number.isNaN(offset) ? 0 : offset,
            {
                search,
                year: Number.isNaN(year) ? null : year,
                month: Number.isNaN(month) ? null : month,
            }
        );
        res.status(200).json(images);
    } catch (err) {
        console.error('Erreur controller getRecentImages:', err);
        res.status(500).json({ error: 'Erreur serveur' });
    }
};
