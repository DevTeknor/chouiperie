const path = require('path');
const fs = require('fs');
const db = require('../db');

async function uploadImage(userId, file, body) {
    if (!file) throw new Error('Aucun fichier');

    const description = body;
    const relativePath = path.relative(path.join(__dirname, '..'), file.path);
    const imageUrl = `http://localhost:5000/${relativePath.replace(
        /\\/g,
        '/'
    )}`;

    const [result] = await db.query(
        `
    INSERT INTO images (image_url, description, uploaded_at, user_id)
    VALUES (?, ?, NOW(), ?)`,
        [imageUrl, description, userId]
    );

    const imageId = result.insertId;

    return { message: 'Image uploadée', imageId, imageUrl };
}

async function getImageById(imageId) {
    const [[image]] = await db.query(
        `SELECT * FROM images WHERE image_id = ?`,
        [imageId]
    );
    if (!image) throw { code: 'NOT_FOUND' };

    const filepath = path.join(
        __dirname,
        '..',
        image.image_url.replace('http://localhost:5000/', '')
    );
    if (!fs.existsSync(filepath)) throw { code: 'NOT_FOUND' };

    return fs.createReadStream(filepath);
}

async function getRecentImages() {
    const [images] = await db.query(`
    SELECT image_id, image_url, description, uploaded_at
    FROM images
    ORDER BY uploaded_at DESC
    LIMIT 12`);

    return images;
}

module.exports = { uploadImage, getImageById, getRecentImages };
