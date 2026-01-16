"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPost = createPost;
exports.getAllPosts = getAllPosts;
exports.getRecentPosts = getRecentPosts;
exports.getPostById = getPostById;
exports.updatePostById = updatePostById;
exports.deletePostById = deletePostById;
const db_1 = __importDefault(require("../db"));
async function createPost(title, content, userId) {
    const query = `
    INSERT INTO posts (title, content, uploaded_at, user_id)
    VALUES (?, ?, NOW(), ?)
  `;
    const [result] = await db_1.default.query(query, [title, content, userId]);
    return result.insertId;
}
async function getAllPosts() {
    const query = `
    SELECT p.post_id, p.title, p.content, p.uploaded_at, u.firstname, u.lastname
    FROM posts p
    JOIN users u ON p.user_id = u.user_id
    ORDER BY p.uploaded_at DESC
  `;
    const [result] = await db_1.default.query(query);
    return result;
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
async function getPostById(postId) {
    const query = `
        SELECT p.post_id, p.title, p.content, p.uploaded_at, u.firstname, u.lastname
        FROM posts p
        JOIN users u ON p.user_id = u.user_id
        WHERE p.post_id = ?
    `;
    const [result] = await db_1.default.query(query, [postId]);
    if (result.length === 0) {
        return null;
    }
    const post = result[0];
    const [images] = await db_1.default.query('SELECT * FROM images WHERE post_id = ?', [postId]);
    return { ...post, images };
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
