const imageService = require('../services/imageService');

exports.uploadImage = async (req, res) => {
  try {
    const result = await imageService.saveImage(req.user.userId, req.file, req.body);
    res.status(201).json(result);
  } catch (err) {
    console.error('Erreur controller uploadImage:', err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

exports.getImageById = async (req, res) => {
  try {
    const fileStream = await imageService.getImageStream(req.params.id, req.user.userId);
    fileStream.pipe(res);
  } catch (err) {
    if (err.code === 'NOT_FOUND') return res.status(404).send('Image introuvable');
    if (err.code === 'UNAUTHORIZED') return res.status(403).send('Accès interdit');
    console.error('Erreur controller viewImage:', err);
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