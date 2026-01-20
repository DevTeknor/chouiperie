'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { apiClient } from '@/api/client';
import SocialPostCard from '@/components/Posts/SocialPostCard';
import { PostWithUser } from '@/api/post.api';
import css from '@/styles/pages/postPage.module.scss';

export default function PostPage() {
    const { id } = useParams();
    const [post, setPost] = useState<PostWithUser | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchPost = async () => {
            if (!id) return;
            setLoading(true);
            try {
                const data = await apiClient<PostWithUser>(`/api/posts/${id}`);
                setPost(data);
            } catch (err) {
                console.error(err);
                setError('Impossible de charger le message.');
            } finally {
                setLoading(false);
            }
        };

        fetchPost();
    }, [id]);

    if (loading) return <main className={css.postPage}><div className="loading">Chargement...</div></main>;
    if (error || !post) return <main className={css.postPage}><div className="error">{error || 'Message introuvable'}</div></main>;

    return (
        <main className={css.postPage}>
            <div className={css.backLink}>
                <a href="/forum">← Retour au forum</a>
            </div>
            <SocialPostCard post={post} />
        </main>
    );
}
