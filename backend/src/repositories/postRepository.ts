import db from '../db';
import { OkPacket, Post, RowDataPacket } from '../types';

export interface PostWithUser extends Post {
    firstname: string;
    lastname?: string;
}

export async function createPost(title: string, content: string, userId: number, parentId: number | null = null): Promise<number> {
    const query = `
    INSERT INTO posts (title, content, uploaded_at, user_id, parent_id)
    VALUES (?, ?, NOW(), ?, ?)
  `;

    const [result] = await db.query<OkPacket>(query, [title, content, userId, parentId]);
    return result.insertId;
}

export async function getAllPosts(currentUserId: number = 0): Promise<PostWithUser[]> {
    const query = `
    SELECT 
        p.post_id, p.title, p.content, p.uploaded_at, p.parent_id,
        u.firstname, u.lastname,
        (SELECT COUNT(*) FROM posts WHERE parent_id = p.post_id) as reply_count,
        (SELECT COUNT(*) FROM post_likes WHERE post_id = p.post_id) as like_count,
        (SELECT COUNT(*) > 0 FROM post_likes WHERE post_id = p.post_id AND user_id = ?) as is_liked_by_me
    FROM posts p
    JOIN users u ON p.user_id = u.user_id
    WHERE p.parent_id IS NULL
    ORDER BY p.uploaded_at DESC
  `;

    const [result] = await db.query<(PostWithUser & RowDataPacket)[]>(query, [currentUserId]);
    return result.map(post => ({
        ...post,
        is_liked_by_me: Boolean(post.is_liked_by_me)
    }));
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
    const query = `
        SELECT 
            p.post_id, p.title, p.content, p.uploaded_at, p.parent_id,
            u.firstname, u.lastname,
            (SELECT COUNT(*) FROM posts WHERE parent_id = p.post_id) as reply_count,
            (SELECT COUNT(*) FROM post_likes WHERE post_id = p.post_id) as like_count,
            (SELECT COUNT(*) > 0 FROM post_likes WHERE post_id = p.post_id AND user_id = ?) as is_liked_by_me
        FROM posts p
        JOIN users u ON p.user_id = u.user_id
        WHERE p.post_id = ?
    `;

    const [result] = await db.query<(PostWithUser & RowDataPacket)[]>(query, [currentUserId, postId]);
    if (result.length === 0) {
        return null;
    }

    const post = result[0];
    post.is_liked_by_me = Boolean(post.is_liked_by_me);

    const [images] = await db.query<any[]>('SELECT * FROM images WHERE post_id = ?', [postId]);
    
    return { ...post, images };
}



export async function getReplies(postId: number, currentUserId: number = 0): Promise<PostWithUser[]> {
    const query = `
    SELECT 
        p.post_id, p.title, p.content, p.uploaded_at, p.parent_id,
        u.firstname, u.lastname,
        (SELECT COUNT(*) FROM posts WHERE parent_id = p.post_id) as reply_count,
        (SELECT COUNT(*) FROM post_likes WHERE post_id = p.post_id) as like_count,
        (SELECT COUNT(*) > 0 FROM post_likes WHERE post_id = p.post_id AND user_id = ?) as is_liked_by_me
    FROM posts p
    JOIN users u ON p.user_id = u.user_id
    WHERE p.parent_id = ?
    ORDER BY p.uploaded_at ASC
  `;

    const [result] = await db.query<PostWithUser[]>(query, [currentUserId, postId]);
    return result.map(post => ({
        ...post,
        is_liked_by_me: Boolean(post.is_liked_by_me)
    }));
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

export async function updatePostById(postId: number, title: string, content: string): Promise<number> {
    const query = `
        UPDATE posts
        SET title = ?, content = ?
        WHERE post_id = ?
    `;

    const [result] = await db.query<OkPacket>(query, [title, content, postId]);
    return result.affectedRows;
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
