const path = require('path');
const fs = require('fs');
const db = require('../db');

const PUBLIC_BASE_URL =
    process.env.PUBLIC_BASE_URL ||
    `http://localhost:${process.env.PORT || 5000}`;

async function uploadImage(userId, file, body) {
    if (!file) throw new Error('Aucun fichier');

    const description = body?.description || '';
    const relativePath = path
        .relative(path.join(__dirname, '..'), file.path)
        .replace(/\\/g, '/');
    const imageUrl = `${PUBLIC_BASE_URL}/${relativePath}`;

    const [result] = await db.query(
        `
    INSERT INTO images (image_url, description, uploaded_at, user_id)
    VALUES (?, ?, NOW(), ?)`,
        [imageUrl, description, userId]
    );

    const imageId = result.insertId;

    return { message: 'Image uploadée', imageId, imageUrl };
}

async function uploadImages(userId, files, body) {
    if (!files || files.length === 0) throw new Error('Aucun fichier');

    const description = body?.description || '';
    const results = [];

    for (const file of files) {
        const relativePath = path
            .relative(path.join(__dirname, '..'), file.path)
            .replace(/\\/g, '/');
        const imageUrl = `${PUBLIC_BASE_URL}/${relativePath}`;

        const [result] = await db.query(
            `
    INSERT INTO images (image_url, description, uploaded_at, user_id)
    VALUES (?, ?, NOW(), ?)`,
            [imageUrl, description, userId]
        );

        results.push({
            imageId: result.insertId,
            imageUrl,
        });
    }

    return { message: 'Images uploadées', items: results };
}

async function getImageById(imageId) {
    const [[image]] = await db.query(
        `SELECT * FROM images WHERE image_id = ?`,
        [imageId]
    );
    if (!image) throw { code: 'NOT_FOUND' };

    const relativePath = image.image_url.replace(
        `${PUBLIC_BASE_URL}/`,
        ''
    );
    const filepath = path.join(__dirname, '..', relativePath);
    if (!fs.existsSync(filepath)) throw { code: 'NOT_FOUND' };

    return fs.createReadStream(filepath);
}

async function getRecentImages(limit = 12, offset = 0) {
    const [images] = await db.query(
        `
    SELECT image_id, image_url, description, uploaded_at
    FROM images
    ORDER BY uploaded_at DESC, image_id DESC
    LIMIT ? OFFSET ?`,
        [limit, offset]
    );

    return images;
}

module.exports = { uploadImage, uploadImages, getImageById, getRecentImages };
