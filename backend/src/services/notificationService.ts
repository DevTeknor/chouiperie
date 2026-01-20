
import * as notificationRepository from '../repositories/notificationRepository';

export const getNotifications = async (userId: number) => {
    return await notificationRepository.getNotificationsByUserId(userId);
};

export const createNotification = async (
    userId: number,
    actorId: number,
    type: 'like' | 'reply',
    referenceId: number
) => {
    // Prevent self-notification
    if (userId === actorId) return;
    
    // Check if identical notification exists recently? (Optional spam prevention)
    // For now, just create.
    await notificationRepository.createNotification(userId, actorId, type, referenceId);
};

export const markAsRead = async (notificationId: number, userId: number) => {
    await notificationRepository.markAsRead(notificationId, userId);
};

export const markAllAsRead = async (userId: number) => {
    await notificationRepository.markAllAsRead(userId);
};
