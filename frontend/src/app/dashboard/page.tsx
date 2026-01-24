'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import css from '@/styles/pages/dashboard.module.scss';


export default function DashboardPage() {
    const { user } = useAuth();
    const [stats, setStats] = useState({ postsCount: 0, imagesCount: 0, documentsCount: 0 });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/stats/me`, {
                    credentials: 'include'
                });
                if (res.ok) {
                    const data = await res.json();
                    setStats(data);
                }
            } catch (e) {
                console.error(e);
            }
        };
        fetchStats();
    }, []);

    return (
            <div className={css.dashboardPage}>
                <h1>Bonjour, <span>{user?.firstname || 'Membre'}</span></h1>
                <p className={css.welcomeMessage}>Ravi de vous revoir au Domaine. Voici ce qu'il s'est passé depuis votre dernière visite.</p>

                <div className={css.gridContainer}>
                    {/* Notifications / Important Updates */}
                    <div className={`${css.card} ${css.notificationsCard}`}>
                        <h3>
                             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
                            </svg>
                            Dernières Notifications
                        </h3>
                        <p style={{color: 'rgba(255,255,255,0.5)', fontStyle: 'italic'}}>Vous êtes à jour ! Aucune nouvelle notification majeure.</p>
                        {/* TODO: Integrate actual notification list component when ready */}
                    </div>

                    {/* Quick Stats */}
                    <div className={`${css.card} ${css.statsCard}`}>
                        <h3>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
                            </svg>
                            Votre Activité
                        </h3>
                        <div className={css.statItem}>
                            <span className={css.statLabel}>Posts publiés</span>
                            <span className={css.statValue}>{stats.postsCount}</span>
                        </div>
                        <div className={css.statItem}>
                            <span className={css.statLabel}>Photos partagées</span>
                            <span className={css.statValue}>{stats.imagesCount}</span>
                        </div>
                        <div className={css.statItem}>
                            <span className={css.statLabel}>Documents déposés</span>
                            <span className={css.statValue}>{stats.documentsCount}</span>
                        </div>
                    </div>

                    {/* Recent Activity Feed */}
                    <div className={`${css.card} ${css.activityCard}`}>
                        <h3>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                            </svg>
                            Activité du Domaine
                        </h3>
                        <p style={{color: 'rgba(255,255,255,0.5)', fontStyle: 'italic'}}>Le fil d'activité sera bientôt disponible.</p>
                        {/* TODO: Integrate Activity Feed */}
                    </div>
                </div>
            </div>
    );
}
