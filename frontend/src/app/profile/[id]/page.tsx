'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { apiClient } from '@/api/client';
import SocialPostCard from '@/components/Posts/SocialPostCard';
import css from '@/styles/pages/profilePage.module.scss';
import { PostWithUser } from '@/api/post.api';

interface UserProfile {
    user_id: number;
    firstname: string;
    lastname: string;
    email: string;
    role: string;
    level: number;
}

interface ProfileData {
    user: UserProfile;
    posts: PostWithUser[];
}

export default function PublicProfilePage() {
    const { id } = useParams();
    const router = useRouter();
    const { user: currentUser } = useAuth();
    
    const [profile, setProfile] = useState<ProfileData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchProfile = async () => {
            if (!id) return;
            setLoading(true);
            try {
                const data = await apiClient<ProfileData>(`/api/users/${id}/profile`);
                setProfile(data);
            } catch (err) {
                console.error(err);
                setError('Impossible de charger le profil.');
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [id]);

    if (loading) return <main className={css.profilePage}><div className="loading">Chargement...</div></main>;
    if (error || !profile) return <main className={css.profilePage}><div className="error">{error || 'Profil introuvable'}</div></main>;

    const { user, posts } = profile;

    return (
        <main className={css.profilePage}>
            <div className={css.profileHeader}>
                 <div className={css.avatarLarge}>
                    <img src="/userTemplate.png" alt={`${user.firstname} ${user.lastname}`} />
                 </div>
                 <div className={css.userInfo}>
                    <h1>{user.firstname} {user.lastname}</h1>
                    <p className={css.roleBadge}>{user.role} • Niveau {user.level}</p>
                    {/* Only show email if it's me or admin? Or maybe not on public profile */}
                 </div>
            </div>

            <section className={css.postsSection}>
                <h2>Publications ({posts.length})</h2>
                <div className={css.postsList}>
                    {posts.length === 0 ? (
                        <p className={css.emptyMessage}>Cet utilisateur n'a rien publié pour le moment.</p>
                    ) : (
                        posts.map(post => (
                            <SocialPostCard key={post.post_id} post={post} />
                        ))
                    )}
                </div>
            </section>
        </main>
    );
}
