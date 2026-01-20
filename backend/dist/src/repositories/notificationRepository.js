"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createNotification = createNotification;
exports.getNotificationsByUserId = getNotificationsByUserId;
exports.markAsRead = markAsRead;
exports.markAllAsRead = markAllAsRead;
const db_1 = __importDefault(require("../db"));
async function createNotification(userId, actorId, type, referenceId) {
    const query = `
        INSERT INTO notifications (user_id, actor_id, type, reference_id)
        VALUES (?, ?, ?, ?)
    `;
    await db_1.default.query(query, [userId, actorId, type, referenceId]);
}
async function getNotificationsByUserId(userId) {
    const query = `
        SELECT 
            n.*,
            u.firstname as actor_firstname,
            u.lastname as actor_lastname,
            p.title as post_title
        FROM notifications n
        JOIN users u ON n.actor_id = u.user_id
        LEFT JOIN posts p ON n.reference_id = p.post_id
        WHERE n.user_id = ?
        ORDER BY n.created_at DESC
        LIMIT 50
    `;
    const [rows] = await db_1.default.query(query, [userId]);
    return rows;
}
async function markAsRead(notificationId, userId) {
    const query = `
        UPDATE notifications
        SET is_read = TRUE
        WHERE notification_id = ? AND user_id = ?
    `;
    await db_1.default.query(query, [notificationId, userId]);
}
async function markAllAsRead(userId) {
    const query = `
        UPDATE notifications
        SET is_read = TRUE
        WHERE user_id = ?
    `;
    await db_1.default.query(query, [userId]);
}
