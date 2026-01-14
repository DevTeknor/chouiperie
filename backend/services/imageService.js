/*
 * Service de gestion des images.
 * Modifié pour gérer le stockage des chemins relatifs en base de données
 * et la construction dynamique des URLs complètes.
 */
const path = require('path');
const fs = require('fs');
const db = require('../db');

// URL de base pour servir les fichiers statiques (ex: http://localhost:5000)
// Utilise la variable d'env si dispo, sinon fallback local
const PUBLIC_BASE_URL =
    process.env.PUBLIC_BASE_URL ||
    `http://localhost:${process.env.PORT || 5000}`;

/**
 * Helper pour construire l'URL complète à partir d'un chemin relatif
 * Si l'URL stockée est déjà absolue (legacy), on la retourne telle quelle.
 * Sinon, on préfixe avec PUBLIC_BASE_URL.
 */
function getFullUrl(urlData) {
    if (!urlData) return null;
    if (urlData.startsWith('http')) return urlData; // Déjà absolue
    // Assure qu'on ne double pas le slash si présent
    const cleanPath = urlData.startsWith('/') ? urlData : `/${urlData}`;
    return `${PUBLIC_BASE_URL}${cleanPath}`;
}

async function uploadImage(userId, file, body) {
    if (!file) throw new Error('Aucun fichier');

    const description = body?.description || '';
    
    // On calcule le chemin relatif par rapport à la racine du backend (où se trouve 'uploads')
    // file.path donne le chemin absolu sur le disque
    const relativePath = path
        .relative(path.join(__dirname, '..'), file.path)
        .replace(/\\/g, '/'); // Force les forward slash pour uniformité (Windows/Linux)

    // On stocke UNIQUEMENT le chemin relatif en base (ex: /uploads/2024/01/image.jpg)
    // Cela rend la base portable.
    const dbPath = `/${relativePath}`;

    const [result] = await db.query(
        `
    INSERT INTO images (image_url, description, uploaded_at, user_id)
    VALUES (?, ?, NOW(), ?)`,
        [dbPath, description, userId]
    );

    const imageId = result.insertId;
    // On retourne l'URL complète pour l'affichage immédiat en front
    const fullUrl = getFullUrl(dbPath);

    return { message: 'Image uploadée', imageId, imageUrl: fullUrl };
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

        // Calcul du chemin relatif
        const relativePath = path
            .relative(path.join(__dirname, '..'), file.path)
            .replace(/\\/g, '/');
        
        // Stockage du chemin relatif (ex: /uploads/...)
        const dbPath = `/${relativePath}`;

        const [result] = await db.query(
            `
    INSERT INTO images (image_url, description, uploaded_at, user_id)
    VALUES (?, ?, NOW(), ?)`,
            [dbPath, description, userId]
        );

        const imageId = result.insertId;

        // Gestion des Tags (inchangé)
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
            imageUrl: getFullUrl(dbPath), // On retourne l'URL complète au front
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

    // Si l'URL stockée est absolue (vieux format), on essaie de l'adapter
    // Si relative, on l'utilise pour trouver le fichier sur le disque
    let relativePath;
    if (image.image_url.startsWith('http')) {
         relativePath = image.image_url.replace(
            `${PUBLIC_BASE_URL}/`,
            ''
        );
    } else {
        // Enlève le slash initial s'il existe pour path.join
        relativePath = image.image_url.startsWith('/') ? image.image_url.substring(1) : image.image_url;
    }

    const filepath = path.join(__dirname, '..', relativePath);
    if (!fs.existsSync(filepath)) throw { code: 'NOT_FOUND' };

    return fs.createReadStream(filepath);
}

function sanitizeTag(tag) {
    return String(tag).trim().toLowerCase();
}

async function getRecentImages(limit = 12, offset = 0, filters = {}) {
    const { search, year, month } = filters;

    const where = [];
    const params = [];

    if (year) {
        where.push('YEAR(i.uploaded_at) = ?');
        params.push(year);
    }
    if (month) {
        where.push('MONTH(i.uploaded_at) = ?');
        params.push(month);
    }

    const searchClause = search
        ? `
        HAVING (
            LOWER(i.description) LIKE ?
            OR LOWER(i.image_url) LIKE ?
            OR SUM(CASE WHEN LOWER(it.name) LIKE ? THEN 1 ELSE 0 END) > 0
        )`
        : '';

    // Note: GROUP_CONCAT peut être limité en longueur par défaut MySQL, mais suffisant ici
    const sql = `
    SELECT 
        i.image_id, 
        i.image_url, 
        i.description, 
        i.uploaded_at,
        GROUP_CONCAT(DISTINCT it.name) AS tags
    FROM images i
    LEFT JOIN tag t ON t.image_id = i.image_id
    LEFT JOIN images_tags it ON it.images_tag_id = t.images_tag_id
    ${where.length ? `WHERE ${where.join(' AND ')}` : ''}
    GROUP BY i.image_id, i.image_url, i.description, i.uploaded_at
    ${searchClause}
    ORDER BY i.uploaded_at DESC, i.image_id DESC
    LIMIT ? OFFSET ?`;

    const finalParams = search
        ? [...params, `%${search.toLowerCase()}%`, `%${search.toLowerCase()}%`, `%${search.toLowerCase()}%`, limit, offset]
        : [...params, limit, offset];

    const [images] = await db.query(sql, finalParams);

    // Mapper les résultats pour retourner des URLs complètes
    return images.map((img) => ({
        ...img,
        image_url: getFullUrl(img.image_url), // Transformation dynamique
        tags: img.tags
            ? String(img.tags)
                  .split(',')
                  .map((t) => t.trim())
                  .filter(Boolean)
            : [],
    }));
}
module.exports = { uploadImage, uploadImages, getImageById, getRecentImages };
