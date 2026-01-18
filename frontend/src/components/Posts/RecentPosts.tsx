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

    useEffect(() => {
        if (initialPosts.length > 0) return;

        postApi.getAllPosts()
            .then(data => {
                setPosts(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [initialPosts]);

    if (loading) return <div>Chargement...</div>;

    return (
        <section className={css.recentPosts}>
            {posts.map(post => (
                <SocialPostCard key={post.post_id} post={post} />
            ))}
        </section>
    );
}
