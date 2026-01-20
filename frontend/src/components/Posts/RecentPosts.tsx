'use client';

import { useEffect, useState } from 'react';
import { postApi, PostWithUser } from '@/api/post.api';
import SocialPostCard from './SocialPostCard';
import css from '@/styles/components/posts/recentPosts.module.scss';

interface RecentPostsProps {
    initialPosts?: PostWithUser[];
}

export default function RecentPosts({ initialPosts = [] }: RecentPostsProps) {
    const [posts, setPosts] = useState<PostWithUser[]>(initialPosts);
    const [loading, setLoading] = useState(initialPosts.length === 0);
    const [loadingMore, setLoadingMore] = useState(false);
    const [offset, setOffset] = useState(0);
    const [hasMore, setHasMore] = useState(true);
    const LIMIT = 5;

    useEffect(() => {
        if (initialPosts.length > 0) {
             setOffset(initialPosts.length);
             return;
        }

        postApi.getAllPosts(LIMIT, 0)
            .then(data => {
                setPosts(data);
                setOffset(data.length);
                if (data.length < LIMIT) setHasMore(false);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    const loadMore = async () => {
        if (loadingMore) return;
        setLoadingMore(true);
        try {
            const newPosts = await postApi.getAllPosts(LIMIT, offset);
            if (newPosts.length < LIMIT) setHasMore(false);
            setPosts(prev => [...prev, ...newPosts]);
            setOffset(prev => prev + newPosts.length);
        } catch (err) {
             console.error(err);
        } finally {
            setLoadingMore(false);
        }
    };

    if (loading) return <div>Chargement...</div>;

    return (
        <section className={css.recentPosts}>
            {posts.map(post => (
                <SocialPostCard key={post.post_id} post={post} />
            ))}
            
            {hasMore && !loading && (
                <div className={css.archiveLink} onClick={loadMore}>
                    {loadingMore ? 'Chargement...' : 'Charger les archives'}
                </div>
            )}
        </section>
    );
}
