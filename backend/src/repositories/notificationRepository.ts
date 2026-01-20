
import db from '../db';
import { OkPacket } from '../types';

export interface Notification {
    notification_id: number;
    user_id: number;
    actor_id: number;
    type: 'like' | 'reply';
    reference_id: number;
    is_read: boolean;
    created_at: string;
    // Joined fields
    actor_firstname: string;
    actor_lastname: string;
    post_title?: string; // Optional context
}

export async function createNotification(
    userId: number,
    actorId: number,
    type: 'like' | 'reply',
    referenceId: number
): Promise<void> {
    const query = `
        INSERT INTO notifications (user_id, actor_id, type, reference_id)
        VALUES (?, ?, ?, ?)
    `;
    await db.query(query, [userId, actorId, type, referenceId]);
}

export async function getNotificationsByUserId(userId: number): Promise<Notification[]> {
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
    const [rows] = await db.query<any[]>(query, [userId]);
    return rows as Notification[];
}

export async function markAsRead(notificationId: number, userId: number): Promise<void> {
    const query = `
        UPDATE notifications
        SET is_read = TRUE
        WHERE notification_id = ? AND user_id = ?
    `;
    await db.query(query, [notificationId, userId]);
}

export async function markAllAsRead(userId: number): Promise<void> {
     const query = `
        UPDATE notifications
        SET is_read = TRUE
        WHERE user_id = ?
    `;
    await db.query(query, [userId]);
}
