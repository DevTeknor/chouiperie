const path = require('path');
const fs = require('fs');
const db = require('../db');

exports.saveImage = async (userId, file, body) => {
  if (!file) throw new Error('Aucun fichier');

  const { description, tags } = body;
  const tagArray = Array.isArray(tags) ? tags : JSON.parse(tags);
  const relativePath = path.relative(path.join(__dirname, '..'), file.path);
  const imageUrl = `http://localhost:5000/${relativePath.replace(/\\/g, '/')}`;

  const [result] = await db.query(`
    INSERT INTO images (image_url, description, uploaded_at, user_id)
    VALUES (?, ?, NOW(), ?)`,
    [imageUrl, description, userId]
  );

  const imageId = result.insertId;

  for (const tagId of tagArray) {
    await db.query(`INSERT INTO tag (image_id, tag_id) VALUES (?, ?)`, [imageId, tagId]);
  }

  return { message: 'Image enregistrée', imageId, imageUrl };
};

exports.getImageStream = async (imageId, requesterId) => {
  const [[image]] = await db.query(`SELECT * FROM images WHERE image_id = ?`, [imageId]);
  if (!image) throw { code: 'NOT_FOUND' };

  // Ex. : autoriser seulement l’auteur
  // if (image.user_id !== requesterId) throw { code: 'UNAUTHORIZED' };

  const filepath = path.join(__dirname, '..', image.image_url.replace('http://localhost:5000/', ''));
  if (!fs.existsSync(filepath)) throw { code: 'NOT_FOUND' };

  return fs.createReadStream(filepath);
};
