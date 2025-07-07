const imageService = require('../services/imageService');

exports.uploadImage = async (req, res) => {
    try {
        const result = await imageService.uploadImage(
            req.user.userId,
            req.file,
            req.body
        );
        res.status(201).json(result);
    } catch (err) {
        console.error('Erreur controller uploadImage:', err);
        res.status(500).json({ error: 'Erreur serveur' });
    }
};

exports.getImageById = async (req, res) => {
    try {
        const flux = await imageService.getImagebyId(
            req.params.id,
            req.user.userId
        );
        flux.pipe(res);
    } catch (err) {
        console.error('Erreur controller getImageById:', err);
        res.status(500).send('Erreur serveur');
    }
};

exports.getRecentImages = async (req, res) => {
    try {
        const images = await imageService.getRecentImages();
        res.status(200).json(images);
    } catch (err) {
        console.error('Erreur controller getRecentImages:', err);
        res.status(500).json({ error: 'Erreur serveur' });
    }
};
