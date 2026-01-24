import db from '../db';
import { OkPacket, Post, RowDataPacket } from '../types';

export interface PostWithUser extends Post {
    firstname: string;
    lastname?: string;
}

export async function createPost(title: string | null, content: string, userId: number, parentId: number | null = null): Promise<number> {
    const query = `
    INSERT INTO posts (title, content, uploaded_at, user_id, parent_id)
    VALUES (?, ?, NOW(), ?, ?)
  `;

    const [result] = await db.query<OkPacket>(query, [title, content, userId, parentId]);
    return result.insertId;
}

export async function getAllPosts(currentUserId: number = 0, limit: number = 10, offset: number = 0): Promise<(PostWithUser & { images: any[] })[]> {
    await db.query('SET SESSION group_concat_max_len = 100000;');
    const query = `
    SELECT 
        p.post_id, p.title, p.content, p.uploaded_at, p.parent_id, p.user_id,
        u.firstname, u.lastname,
        (SELECT COUNT(*) FROM posts WHERE parent_id = p.post_id) as reply_count,
        (SELECT COUNT(*) FROM post_likes WHERE post_id = p.post_id) as like_count,
        (SELECT COUNT(*) > 0 FROM post_likes WHERE post_id = p.post_id AND user_id = ?) as is_liked_by_me,
        (SELECT GROUP_CONCAT(CONCAT(reaction, ':', cnt) SEPARATOR ',') FROM (SELECT reaction, COUNT(*) as cnt FROM post_reactions WHERE post_id = p.post_id GROUP BY reaction) as r) as all_reactions,
        (SELECT reaction FROM post_reactions WHERE post_id = p.post_id AND user_id = ?) as my_reaction,
        CONCAT('[', IFNULL(GROUP_CONCAT(DISTINCT 
            JSON_OBJECT(
                'image_id', i.image_id, 
                'title', i.title,
                'image_url', i.image_url,
                'description', i.description,
                'tags', (SELECT GROUP_CONCAT(tgt.name) FROM tags tgt JOIN image_tags itgt ON tgt.tag_id = itgt.tag_id WHERE itgt.image_id = i.image_id)
            )
        ), ''), ']') as images
    FROM posts p
    JOIN users u ON p.user_id = u.user_id
    LEFT JOIN images i ON p.post_id = i.post_id
    WHERE p.parent_id IS NULL
    GROUP BY p.post_id
    ORDER BY p.uploaded_at DESC
    LIMIT ? OFFSET ?
  `;

    const [result] = await db.query<any[]>(query, [currentUserId, currentUserId, limit, offset]);
    return result.map(post => {
        let images = [];
        try {
            images = typeof post.images === 'string' ? JSON.parse(post.images) : post.images;
        } catch (e) {
            console.error('Error parsing images JSON:', e);
            images = [];
        }
        return {
            ...post,
            is_liked_by_me: Boolean(post.is_liked_by_me),
            images: (images || []).filter((img: any) => img && img.image_id),
        };
    });
}

export async function getRecentPosts(): Promise<PostWithUser[]> {
    const query = `
    SELECT p.post_id, p.title, p.content, p.uploaded_at, u.firstname
    FROM posts p
    JOIN users u ON p.user_id = u.user_id
    ORDER BY p.uploaded_at DESC
    LIMIT 5
  `;

    const [result] = await db.query<(PostWithUser & RowDataPacket)[]>(query);
    return result;
}



export async function getPostById(postId: number, currentUserId: number = 0): Promise<(PostWithUser & { images: any[] }) | null> {
    await db.query('SET SESSION group_concat_max_len = 100000;');
    const query = `
        SELECT 
            p.post_id, p.title, p.content, p.uploaded_at, p.parent_id, p.user_id,
            u.firstname, u.lastname,
            (SELECT COUNT(*) FROM posts WHERE parent_id = p.post_id) as reply_count,
            (SELECT COUNT(*) FROM post_likes WHERE post_id = p.post_id) as like_count,
            (SELECT COUNT(*) > 0 FROM post_likes WHERE post_id = p.post_id AND user_id = ?) as is_liked_by_me,
            (SELECT GROUP_CONCAT(CONCAT(reaction, ':', cnt) SEPARATOR ',') FROM (SELECT reaction, COUNT(*) as cnt FROM post_reactions WHERE post_id = p.post_id GROUP BY reaction) as r) as all_reactions,
            (SELECT reaction FROM post_reactions WHERE post_id = p.post_id AND user_id = ?) as my_reaction
        FROM posts p
        JOIN users u ON p.user_id = u.user_id
        WHERE p.post_id = ?
    `;

    const [result] = await db.query<(PostWithUser & RowDataPacket)[]>(query, [currentUserId, currentUserId, postId]);
    if (result.length === 0) {
        return null;
    }

    const post = result[0];
    post.is_liked_by_me = Boolean(post.is_liked_by_me);

    const [images] = await db.query<any[]>('SELECT * FROM images WHERE post_id = ?', [postId]);
    
    return { ...post, images };
}



export async function getReplies(postId: number, currentUserId: number = 0): Promise<(PostWithUser & { images: any[] })[]> {
    await db.query('SET SESSION group_concat_max_len = 100000;');
    const query = `
    SELECT 
        p.post_id, p.title, p.content, p.uploaded_at, p.parent_id, p.user_id,
        u.firstname, u.lastname,
        (SELECT COUNT(*) FROM posts WHERE parent_id = p.post_id) as reply_count,
        (SELECT COUNT(*) FROM post_likes WHERE post_id = p.post_id) as like_count,
        (SELECT COUNT(*) > 0 FROM post_likes WHERE post_id = p.post_id AND user_id = ?) as is_liked_by_me,
        (SELECT GROUP_CONCAT(CONCAT(reaction, ':', cnt) SEPARATOR ',') FROM (SELECT reaction, COUNT(*) as cnt FROM post_reactions WHERE post_id = p.post_id GROUP BY reaction) as r) as all_reactions,
        (SELECT reaction FROM post_reactions WHERE post_id = p.post_id AND user_id = ?) as my_reaction,
        CONCAT('[', IFNULL(GROUP_CONCAT(DISTINCT 
            JSON_OBJECT(
                'image_id', i.image_id, 
                'title', i.title,
                'image_url', i.image_url,
                'description', i.description,
                'tags', (SELECT GROUP_CONCAT(tgt.name) FROM tags tgt JOIN image_tags itgt ON tgt.tag_id = itgt.tag_id WHERE itgt.image_id = i.image_id)
            )
        ), ''), ']') as images
    FROM posts p
    JOIN users u ON p.user_id = u.user_id
    LEFT JOIN images i ON p.post_id = i.post_id
    WHERE p.parent_id = ?
    GROUP BY p.post_id
    ORDER BY p.uploaded_at ASC
  `;

    const [result] = await db.query<any[]>(query, [currentUserId, currentUserId, postId]);
    return result.map(post => {
        let images = [];
        try {
            images = typeof post.images === 'string' ? JSON.parse(post.images) : post.images;
        } catch (e) {
            console.error('Error parsing images JSON:', e);
            images = [];
        }
        return {
            ...post,
            is_liked_by_me: Boolean(post.is_liked_by_me),
            images: (images || []).filter((img: any) => img && img.image_id),
        };
    });
}

export async function toggleLike(postId: number, userId: number): Promise<boolean> {
    // Check if liked
    const checkQuery = 'SELECT 1 FROM post_likes WHERE post_id = ? AND user_id = ?';
    const [rows] = await db.query<RowDataPacket[]>(checkQuery, [postId, userId]);

    if (rows.length > 0) {
        // Unlike
        await db.query('DELETE FROM post_likes WHERE post_id = ? AND user_id = ?', [postId, userId]);
        return false;
    } else {
        // Like
        await db.query('INSERT INTO post_likes (post_id, user_id) VALUES (?, ?)', [postId, userId]);
        return true;
    }
}

export async function toggleReaction(postId: number, userId: number, reaction: string): Promise<string | null> {
    // Check if reacted with ANY emoji
    const checkQuery = 'SELECT reaction FROM post_reactions WHERE post_id = ? AND user_id = ?';
    const [rows] = await db.query<RowDataPacket[]>(checkQuery, [postId, userId]);

    if (rows.length > 0) {
        const currentReaction = rows[0].reaction;
        if (currentReaction === reaction) {
            // Remove if same
            await db.query('DELETE FROM post_reactions WHERE post_id = ? AND user_id = ?', [postId, userId]);
            return null;
        } else {
            // Update if different
            await db.query('UPDATE post_reactions SET reaction = ? WHERE post_id = ? AND user_id = ?', [reaction, postId, userId]);
            return reaction;
        }
    } else {
        // Add new
        await db.query('INSERT INTO post_reactions (post_id, user_id, reaction) VALUES (?, ?, ?)', [postId, userId, reaction]);
        return reaction;
    }
}

export async function updatePostById(postId: number, title: string, content: string): Promise<number> {
    const query = `
        UPDATE posts
        SET title = ?, content = ?
        WHERE post_id = ?
    `;

    const [result] = await db.query<OkPacket>(query, [title, content, postId]);
    return result.affectedRows;
}

export async function getPostsByUserId(userId: number, currentUserId: number = 0): Promise<(PostWithUser & { images: any[] })[]> {
    await db.query('SET SESSION group_concat_max_len = 100000;');
    const query = `
    SELECT 
        p.post_id, p.title, p.content, p.uploaded_at, p.parent_id, p.user_id,
        u.firstname, u.lastname,
        (SELECT COUNT(*) FROM posts WHERE parent_id = p.post_id) as reply_count,
        (SELECT COUNT(*) FROM post_likes WHERE post_id = p.post_id) as like_count,
        (SELECT COUNT(*) > 0 FROM post_likes WHERE post_id = p.post_id AND user_id = ?) as is_liked_by_me,
        (SELECT GROUP_CONCAT(CONCAT(reaction, ':', cnt) SEPARATOR ',') FROM (SELECT reaction, COUNT(*) as cnt FROM post_reactions WHERE post_id = p.post_id GROUP BY reaction) as r) as all_reactions,
        (SELECT reaction FROM post_reactions WHERE post_id = p.post_id AND user_id = ?) as my_reaction,
        CONCAT('[', IFNULL(GROUP_CONCAT(DISTINCT 
            JSON_OBJECT(
                'image_id', i.image_id, 
                'title', i.title,
                'image_url', i.image_url,
                'description', i.description,
                'tags', (SELECT GROUP_CONCAT(tgt.name) FROM tags tgt JOIN image_tags itgt ON tgt.tag_id = itgt.tag_id WHERE itgt.image_id = i.image_id)
            )
        ), ''), ']') as images
    FROM posts p
    JOIN users u ON p.user_id = u.user_id
    LEFT JOIN images i ON p.post_id = i.post_id
    WHERE p.parent_id IS NULL AND p.user_id = ?
    GROUP BY p.post_id
    ORDER BY p.uploaded_at DESC
  `;

    // params: is_liked_by_me (1), my_reaction (2), user_id (3)
    const [result] = await db.query<any[]>(query, [currentUserId, currentUserId, userId]);
    return result.map(post => {
        let images = [];
        try {
            images = typeof post.images === 'string' ? JSON.parse(post.images) : post.images;
        } catch (e) {
            console.error('Error parsing images JSON:', e);
            images = [];
        }
        return {
            ...post,
            is_liked_by_me: Boolean(post.is_liked_by_me),
            images: (images || []).filter((img: any) => img && img.image_id),
        };
    });
}

export async function deletePostById(postId: number): Promise<{ message: string } | null> {
    const query = `
        DELETE FROM posts
        WHERE post_id = ?
    `;

    const [result] = await db.query<OkPacket>(query, [postId]);
    if (result.affectedRows === 0) {
        return null;
    }
    return { message: 'Post supprimé avec succès' };
}
