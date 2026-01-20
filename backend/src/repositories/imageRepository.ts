import db from '../db';
import { OkPacket, ImageEntity } from '../types';

export interface UploadResult {
    imageId: number;
}

export async function insertImage(
    url: string,
    description: string,
    userId: number
): Promise<number> {
    const [result] = await db.query<OkPacket>(
        `
    INSERT INTO images (image_url, description, uploaded_at, user_id)
    VALUES (?, ?, NOW(), ?)`,
        [url, description, userId]
    );
    return result.insertId;
}

export async function findTagByName(name: string): Promise<number | null> {
    const [existing] = await db.query<any[]>(
        `SELECT tag_id FROM tags WHERE name = ?`,
        [name]
    );
    if (existing.length === 0) return null;
    return existing[0].tag_id;
}

export async function createTag(name: string): Promise<number> {
    const [insertTag] = await db.query<OkPacket>(
        `INSERT INTO tags (name) VALUES (?)`,
        [name]
    );
    return insertTag.insertId;
}

export async function linkImageToTag(imageId: number, tagId: number): Promise<void> {
    await db.query(
        `INSERT IGNORE INTO image_tags (image_id, tag_id) VALUES (?, ?)`,
        [imageId, tagId]
    );
}

export async function getImageById(imageId: number): Promise<ImageEntity | null> {
    const [rows] = await db.query<ImageEntity[]>(
        `SELECT * FROM images WHERE image_id = ?`,
        [imageId]
    );
    return rows[0] || null;
}

export async function getRecentImages(limit = 12, offset = 0, filters: any = {}): Promise<any[]> {
    const { search, year, month } = filters;

    const where: string[] = [];
    const params: any[] = [];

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
        i.title,
        i.image_url, 
        i.description, 
        i.uploaded_at,
        i.user_id,
        GROUP_CONCAT(DISTINCT it.name) AS tags,
        GROUP_CONCAT(DISTINCT CONCAT(ir.reaction, ':', ir.user_id)) AS all_reactions
    FROM images i
    LEFT JOIN image_tags t ON t.image_id = i.image_id
    LEFT JOIN tags it ON it.tag_id = t.tag_id
    LEFT JOIN image_reactions ir ON ir.image_id = i.image_id
    ${where.length ? `WHERE ${where.join(' AND ')}` : ''}
    GROUP BY i.image_id, i.title, i.image_url, i.description, i.uploaded_at, i.user_id
    ${searchClause}
    ORDER BY i.uploaded_at DESC, i.image_id DESC
    LIMIT ? OFFSET ?`;

    const finalParams = search
        ? [...params, `%${search.toLowerCase()}%`, `%${search.toLowerCase()}%`, `%${search.toLowerCase()}%`, limit, offset]
        : [...params, limit, offset];

    const [images] = await db.query<any[]>(sql, finalParams);
    return images;
}

export async function linkImagesToPost(imageIds: number[], postId: number): Promise<void> {
    if (imageIds.length === 0) return;
    
    // Create a placeholder string like (?, ?, ?)
    const placeholders = imageIds.map(() => '?').join(',');
    
    await db.query(
        `UPDATE images SET post_id = ? WHERE image_id IN (${placeholders})`,
        [postId, ...imageIds]
    );
}

export async function toggleReaction(userId: number, imageId: number, reaction: string): Promise<void> {
    // Check existing
    const [existing] = await db.query<any[]>(
        'SELECT reaction FROM image_reactions WHERE user_id = ? AND image_id = ?',
        [userId, imageId]
    );

    if (existing.length > 0) {
        const current = existing[0].reaction;
        if (current === reaction) {
            // Toggle off (remove)
            await db.query(
                'DELETE FROM image_reactions WHERE user_id = ? AND image_id = ?',
                [userId, imageId]
            );
        } else {
            // Update to new reaction
            await db.query(
                'UPDATE image_reactions SET reaction = ? WHERE user_id = ? AND image_id = ?',
                [reaction, userId, imageId]
            );
        }
    } else {
        // Insert new
        await db.query(
            'INSERT INTO image_reactions (user_id, image_id, reaction) VALUES (?, ?, ?)',
            [userId, imageId, reaction]
        );
    }
}
