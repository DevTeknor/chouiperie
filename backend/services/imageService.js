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

async function uploadImages(userId, files, meta = []) {
    if (!files || files.length === 0) throw new Error('Aucun fichier');

    const results = [];

    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const description = meta[i]?.description || '';
        const tags = Array.isArray(meta[i]?.tags)
            ? meta[i].tags
            : [];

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

        // Tags
        if (tags.length) {
            for (const tag of tags) {
                const cleanTag = String(tag).trim().toLowerCase();
                if (!cleanTag) continue;
                const [existing] = await db.query(
                    `SELECT images_tag_id FROM images_tags WHERE name = ?`,
                    [cleanTag]
                );
                let tagId;
                if (existing.length === 0) {
                    const [insertTag] = await db.query(
                        `INSERT INTO images_tags (name) VALUES (?)`,
                        [cleanTag]
                    );
                    tagId = insertTag.insertId;
                } else {
                    tagId = existing[0].images_tag_id;
                }

                await db.query(
                    `INSERT IGNORE INTO tag (image_id, images_tag_id) VALUES (?, ?)`,
                    [imageId, tagId]
                );
            }
        }

        results.push({
            imageId,
            imageUrl,
            description,
            tags: tags.map((t) => String(t).trim()).filter(Boolean),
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
    SELECT 
        i.image_id, 
        i.image_url, 
        i.description, 
        i.uploaded_at,
        GROUP_CONCAT(DISTINCT it.name) AS tags
    FROM images i
    LEFT JOIN tag t ON t.image_id = i.image_id
    LEFT JOIN images_tags it ON it.images_tag_id = t.images_tag_id
    GROUP BY i.image_id, i.image_url, i.description, i.uploaded_at
    ORDER BY i.uploaded_at DESC, i.image_id DESC
    LIMIT ? OFFSET ?`,
        [limit, offset]
    );

    // Nettoyage des tags (string concat -> array ou vide)
    return images.map((img) => ({
        ...img,
        tags: img.tags
            ? String(img.tags)
                  .split(',')
                  .map((t) => t.trim())
                  .filter(Boolean)
            : [],
    }));
}

module.exports = { uploadImage, uploadImages, getImageById, getRecentImages };
