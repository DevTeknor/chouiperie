"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.insertImage = insertImage;
exports.findTagByName = findTagByName;
exports.createTag = createTag;
exports.linkImageToTag = linkImageToTag;
exports.getImageById = getImageById;
exports.getRecentImages = getRecentImages;
exports.linkImagesToPost = linkImagesToPost;
const db_1 = __importDefault(require("../db"));
async function insertImage(url, description, userId) {
    const [result] = await db_1.default.query(`
    INSERT INTO images (image_url, description, uploaded_at, user_id)
    VALUES (?, ?, NOW(), ?)`, [url, description, userId]);
    return result.insertId;
}
async function findTagByName(name) {
    const [existing] = await db_1.default.query(`SELECT tag_id FROM tags WHERE name = ?`, [name]);
    if (existing.length === 0)
        return null;
    return existing[0].tag_id;
}
async function createTag(name) {
    const [insertTag] = await db_1.default.query(`INSERT INTO tags (name) VALUES (?)`, [name]);
    return insertTag.insertId;
}
async function linkImageToTag(imageId, tagId) {
    await db_1.default.query(`INSERT IGNORE INTO image_tags (image_id, tag_id) VALUES (?, ?)`, [imageId, tagId]);
}
async function getImageById(imageId) {
    const [rows] = await db_1.default.query(`SELECT * FROM images WHERE image_id = ?`, [imageId]);
    return rows[0] || null;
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
    const sql = `
    SELECT 
        i.image_id, 
        i.image_url, 
        i.description, 
        i.uploaded_at,
        i.user_id,
        GROUP_CONCAT(DISTINCT it.name) AS tags
    FROM images i
    LEFT JOIN image_tags t ON t.image_id = i.image_id
    LEFT JOIN tags it ON it.tag_id = t.tag_id
    ${where.length ? `WHERE ${where.join(' AND ')}` : ''}
    GROUP BY i.image_id, i.image_url, i.description, i.uploaded_at, i.user_id
    ${searchClause}
    ORDER BY i.uploaded_at DESC, i.image_id DESC
    LIMIT ? OFFSET ?`;
    const finalParams = search
        ? [...params, `%${search.toLowerCase()}%`, `%${search.toLowerCase()}%`, `%${search.toLowerCase()}%`, limit, offset]
        : [...params, limit, offset];
    const [images] = await db_1.default.query(sql, finalParams);
    return images;
}
async function linkImagesToPost(imageIds, postId) {
    if (imageIds.length === 0)
        return;
    // Create a placeholder string like (?, ?, ?)
    const placeholders = imageIds.map(() => '?').join(',');
    await db_1.default.query(`UPDATE images SET post_id = ? WHERE image_id IN (${placeholders})`, [postId, ...imageIds]);
}
