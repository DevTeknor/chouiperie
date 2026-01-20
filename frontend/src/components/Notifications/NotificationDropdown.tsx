'use client';

import { useState, useEffect, useRef } from 'react';
import { apiClient } from '@/api/client';
import { useRouter } from 'next/navigation';
import css from '@/styles/components/notifications/notificationDropdown.module.scss';
import SvgRefresh from '@/components/Icons/SvgRefresh';

interface Notification {
    notification_id: number;
    type: 'like' | 'reply';
    reference_id: number;
    is_read: boolean;
    created_at: string;
    actor_firstname: string;
    actor_lastname: string;
    post_title?: string;
}


import { useAuth } from '@/hooks/useAuth';

export default function NotificationDropdown() {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [isOpen, setIsOpen] = useState(false);
    const [unreadCount, setUnreadCount] = useState(0);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const router = useRouter();
    const { isAuthenticated } = useAuth(); // Verify auth

    const fetchNotifications = async () => {
        if (!isAuthenticated) return; // Skip if not logged in
        try {
            const data = await apiClient<Notification[]>('/api/notifications');
            setNotifications(data);
            setUnreadCount(data.filter(n => !n.is_read).length);
        } catch (err) {
            console.error('Failed to fetch notifications', err);
        }
    };

    useEffect(() => {
        if (isAuthenticated) {
            fetchNotifications();
        }
    }, [isAuthenticated]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleNotificationClick = async (n: Notification) => {
        if (!n.is_read) {
            try {
                await apiClient(`/api/notifications/${n.notification_id}/read`, { method: 'PUT' });
                setUnreadCount(prev => Math.max(0, prev - 1));
                setNotifications(prev => prev.map(notif => 
                    notif.notification_id === n.notification_id ? { ...notif, is_read: true } : notif
                ));
            } catch (err) {
                console.error(err);
            }
        }
        setIsOpen(false);
        // Navigate to post (we need a Single Post Page first, let's assume /posts/[id] or just /forum with hash?)
        // Currently we don't have /posts/[id] page, only /forum. 
        // Ideally we should open the post in a modal or navigate to it. 
        // For now, I'll navigate to /forum?postId=... if I can implement that, or just /profile/me if I don't have deep linking.
        // Wait, User Request mentions: "Création d'une page `/post/[id]` pour voir un post spécifique"
        // So I will navigate to /posts/${n.reference_id}
        router.push(`/posts/${n.reference_id}`);
    };

    const handleMarkAllRead = async () => {
        try {
            await apiClient('/api/notifications/read-all', { method: 'PUT' });
            setNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
            setUnreadCount(0);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className={css.wrapper} ref={dropdownRef}>
            <button className={css.bellBtn} onClick={() => setIsOpen(!isOpen)}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
                </svg>
                {unreadCount > 0 && <span className={css.badge}>{unreadCount}</span>}
            </button>

            {isOpen && (
                <div className={css.dropdown}>
                    <div className={css.header}>
                        <h3>Notifications</h3>
                        <div className={css.actions}>
                            <button onClick={fetchNotifications} className={css.refreshBtn} title="Actualiser">
                                <SvgRefresh />
                            </button>
                            <button onClick={handleMarkAllRead} className={css.markAllBtn}>Tout marquer comme lu</button>
                        </div>
                    </div>
                    <div className={css.list}>
                        {notifications.length === 0 ? (
                            <p className={css.empty}>Aucune notification</p>
                        ) : (
                            notifications.map(n => (
                                <div 
                                    key={n.notification_id} 
                                    className={`${css.item} ${!n.is_read ? css.unread : ''}`}
                                    onClick={() => handleNotificationClick(n)}
                                >
                                    <p>
                                        <strong>{n.actor_firstname} {n.actor_lastname}</strong>
                                        {n.type === 'like' ? ' a aimé votre publication' : ' a répondu à votre publication'}
                                    </p>
                                    {n.post_title && <p className={css.context}>"{n.post_title.substring(0, 30)}..."</p>}
                                    <span className={css.date}>{new Date(n.created_at).toLocaleDateString()}</span>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
