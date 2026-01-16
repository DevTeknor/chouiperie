'use client';

import { useEffect, useState } from 'react';
import { postApi, PostWithUser } from '@/api/post.api';
import SocialPostCard from './SocialPostCard';
import css from '@/styles/components/posts/recentPosts.module.scss'; // Reuse or create new

export default function RecentPosts() {
    const [posts, setPosts] = useState<PostWithUser[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        postApi.getAllPosts() // Changed from getRecentPosts to getAllPosts for a full feed
            .then(data => {
                setPosts(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    if (loading) return <div>Chargement...</div>;

    return (
        <section className={css.recentPosts}>
            {posts.map(post => (
                <SocialPostCard key={post.post_id} post={post} />
            ))}
        </section>
    );
}
