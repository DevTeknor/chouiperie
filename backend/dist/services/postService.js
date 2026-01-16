"use strict";
const db = require('../db');
async function createPost(title, content, userId) {
    const query = `
    INSERT INTO posts (title, content, uploaded_at, user_id)
    VALUES (?, ?, NOW(), ?)
  `;
    try {
        const [result] = await db.query(query, [title, content, userId]);
        return result.insertId;
    }
    catch (error) {
        console.error('Erreur createPost:', error);
        throw error;
    }
}
async function getAllPosts() {
    const query = `
    SELECT p.post_id, p.title, p.content, p.uploaded_at, u.firstname, u.lastname
    FROM posts p
    JOIN users u ON p.user_id = u.user_id
    ORDER BY p.uploaded_at DESC
  `;
    try {
        const [result] = await db.query(query);
        return result;
    }
    catch (error) {
        console.error('Erreur getAllPosts:', error);
        throw error;
    }
}
async function getRecentPosts() {
    const query = `
    SELECT p.post_id, p.title, p.content, p.uploaded_at, u.firstname
    FROM posts p
    JOIN users u ON p.user_id = u.user_id
    ORDER BY p.uploaded_at DESC
    LIMIT 5
  `;
    try {
        const [result] = await db.query(query);
        return result;
    }
    catch (error) {
        console.error('Erreur getRecentPosts:', error);
        throw error;
    }
}
async function getPostById(postId) {
    const query = `
        SELECT p.post_id, p.title, p.content, p.uploaded_at, u.firstname, u.lastname
        FROM posts p
        JOIN users u ON p.user_id = u.user_id
        WHERE p.post_id = ?
    `;
    try {
        const [result] = await db.query(query, [postId]);
        if (result.length === 0) {
            return null;
        }
        return result[0];
    }
    catch (error) {
        console.error('Erreur getPostById:', error);
        throw error;
    }
}
async function updatePostById(postId, title, content) {
    const query = `
        UPDATE posts
        SET title = ?, content = ?
        WHERE post_id = ?
    `;
    try {
        const [result] = await db.query(query, [title, content, postId]);
        if (result.affectedRows === 0) {
            throw new Error('Post introuvable');
        }
        return result.affectedRows;
    }
    catch (error) {
        console.error('Erreur updatePost:', error);
        throw error;
    }
}
async function deletePostById(postId) {
    const query = `
        DELETE FROM posts
        WHERE post_id = ?
    `;
    try {
        const [result] = await db.query(query, [postId]);
        if (result.affectedRows === 0) {
            return null;
        }
        return { message: 'Post supprimé avec succès' };
    }
    catch (error) {
        console.error('Erreur deletePost:', error);
        throw error;
    }
}
module.exports = {
    createPost,
    getAllPosts,
    getPostById,
    getRecentPosts,
    updatePostById,
    deletePostById,
};
