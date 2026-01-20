"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPost = createPost;
exports.getAllPosts = getAllPosts;
exports.getRecentPosts = getRecentPosts;
exports.getPostById = getPostById;
exports.getReplies = getReplies;
exports.toggleLike = toggleLike;
exports.updatePostById = updatePostById;
exports.getPostsByUserId = getPostsByUserId;
exports.deletePostById = deletePostById;
const db_1 = __importDefault(require("../db"));
async function createPost(title, content, userId, parentId = null) {
    const query = `
    INSERT INTO posts (title, content, uploaded_at, user_id, parent_id)
    VALUES (?, ?, NOW(), ?, ?)
  `;
    const [result] = await db_1.default.query(query, [title, content, userId, parentId]);
    return result.insertId;
}
async function getAllPosts(currentUserId = 0) {
    const query = `
    SELECT 
        p.post_id, p.title, p.content, p.uploaded_at, p.parent_id, p.user_id,
        u.firstname, u.lastname,
        (SELECT COUNT(*) FROM posts WHERE parent_id = p.post_id) as reply_count,
        (SELECT COUNT(*) FROM post_likes WHERE post_id = p.post_id) as like_count,
        (SELECT COUNT(*) > 0 FROM post_likes WHERE post_id = p.post_id AND user_id = ?) as is_liked_by_me,
        CONCAT('[', IFNULL(GROUP_CONCAT(DISTINCT 
            JSON_OBJECT(
                'image_id', i.image_id, 
                'image_url', i.image_url,
                'description', i.description
            )
        ), ''), ']') as images
    FROM posts p
    JOIN users u ON p.user_id = u.user_id
    LEFT JOIN images i ON p.post_id = i.post_id
    WHERE p.parent_id IS NULL
    GROUP BY p.post_id
    ORDER BY p.uploaded_at DESC
  `;
    const [result] = await db_1.default.query(query, [currentUserId]);
    return result.map(post => {
        let images = [];
        try {
            images = typeof post.images === 'string' ? JSON.parse(post.images) : post.images;
        }
        catch (e) {
            console.error('Error parsing images JSON:', e);
            images = [];
        }
        return {
            ...post,
            is_liked_by_me: Boolean(post.is_liked_by_me),
            images: images || []
        };
    });
}
async function getRecentPosts() {
    const query = `
    SELECT p.post_id, p.title, p.content, p.uploaded_at, u.firstname
    FROM posts p
    JOIN users u ON p.user_id = u.user_id
    ORDER BY p.uploaded_at DESC
    LIMIT 5
  `;
    const [result] = await db_1.default.query(query);
    return result;
}
async function getPostById(postId, currentUserId = 0) {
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
    const [result] = await db_1.default.query(query, [currentUserId, postId]);
    if (result.length === 0) {
        return null;
    }
    const post = result[0];
    post.is_liked_by_me = Boolean(post.is_liked_by_me);
    const [images] = await db_1.default.query('SELECT * FROM images WHERE post_id = ?', [postId]);
    return { ...post, images };
}
async function getReplies(postId, currentUserId = 0) {
    const query = `
    SELECT 
        p.post_id, p.title, p.content, p.uploaded_at, p.parent_id, p.user_id,
        u.firstname, u.lastname,
        (SELECT COUNT(*) FROM posts WHERE parent_id = p.post_id) as reply_count,
        (SELECT COUNT(*) FROM post_likes WHERE post_id = p.post_id) as like_count,
        (SELECT COUNT(*) > 0 FROM post_likes WHERE post_id = p.post_id AND user_id = ?) as is_liked_by_me,
        CONCAT('[', IFNULL(GROUP_CONCAT(DISTINCT 
            JSON_OBJECT(
                'image_id', i.image_id, 
                'image_url', i.image_url,
                'description', i.description
            )
        ), ''), ']') as images
    FROM posts p
    JOIN users u ON p.user_id = u.user_id
    LEFT JOIN images i ON p.post_id = i.post_id
    WHERE p.parent_id = ?
    GROUP BY p.post_id
    ORDER BY p.uploaded_at ASC
  `;
    const [result] = await db_1.default.query(query, [currentUserId, postId]);
    return result.map(post => {
        let images = [];
        try {
            images = typeof post.images === 'string' ? JSON.parse(post.images) : post.images;
        }
        catch (e) {
            console.error('Error parsing images JSON:', e);
            images = [];
        }
        return {
            ...post,
            is_liked_by_me: Boolean(post.is_liked_by_me),
            images: images || []
        };
    });
}
async function toggleLike(postId, userId) {
    // Check if liked
    const checkQuery = 'SELECT 1 FROM post_likes WHERE post_id = ? AND user_id = ?';
    const [rows] = await db_1.default.query(checkQuery, [postId, userId]);
    if (rows.length > 0) {
        // Unlike
        await db_1.default.query('DELETE FROM post_likes WHERE post_id = ? AND user_id = ?', [postId, userId]);
        return false;
    }
    else {
        // Like
        await db_1.default.query('INSERT INTO post_likes (post_id, user_id) VALUES (?, ?)', [postId, userId]);
        return true;
    }
}
async function updatePostById(postId, title, content) {
    const query = `
        UPDATE posts
        SET title = ?, content = ?
        WHERE post_id = ?
    `;
    const [result] = await db_1.default.query(query, [title, content, postId]);
    return result.affectedRows;
}
async function getPostsByUserId(userId, currentUserId = 0) {
    const query = `
    SELECT 
        p.post_id, p.title, p.content, p.uploaded_at, p.parent_id, p.user_id,
        u.firstname, u.lastname,
        (SELECT COUNT(*) FROM posts WHERE parent_id = p.post_id) as reply_count,
        (SELECT COUNT(*) FROM post_likes WHERE post_id = p.post_id) as like_count,
        (SELECT COUNT(*) > 0 FROM post_likes WHERE post_id = p.post_id AND user_id = ?) as is_liked_by_me,
        CONCAT('[', IFNULL(GROUP_CONCAT(DISTINCT 
            JSON_OBJECT(
                'image_id', i.image_id, 
                'image_url', i.image_url,
                'description', i.description
            )
        ), ''), ']') as images
    FROM posts p
    JOIN users u ON p.user_id = u.user_id
    LEFT JOIN images i ON p.post_id = i.post_id
    WHERE p.parent_id IS NULL AND p.user_id = ?
    GROUP BY p.post_id
    ORDER BY p.uploaded_at DESC
  `;
    const [result] = await db_1.default.query(query, [currentUserId, userId]);
    return result.map(post => {
        let images = [];
        try {
            images = typeof post.images === 'string' ? JSON.parse(post.images) : post.images;
        }
        catch (e) {
            console.error('Error parsing images JSON:', e);
            images = [];
        }
        return {
            ...post,
            is_liked_by_me: Boolean(post.is_liked_by_me),
            images: images || []
        };
    });
}
async function deletePostById(postId) {
    const query = `
        DELETE FROM posts
        WHERE post_id = ?
    `;
    const [result] = await db_1.default.query(query, [postId]);
    if (result.affectedRows === 0) {
        return null;
    }
    return { message: 'Post supprimé avec succès' };
}
