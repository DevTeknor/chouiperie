'use client';

import { useEffect, useState } from 'react';
import { postApi, PostWithUser } from '@/api/post.api';
import SocialPostCard from './SocialPostCard';
import css from '@/styles/components/posts/recentPosts.module.scss';

export default function RecentPosts({ posts = [] }: { posts: PostWithUser[] }) {
    if (!posts || posts.length === 0) {
        return <div style={{ textAlign: 'center', padding: '2rem', color: '#888' }}>Aucun post pour le moment.</div>;
    }

    return (
        <section className={css.recentPosts}>
            {posts.map(post => (
                <SocialPostCard key={post.post_id} post={post} />
            ))}
        </section>
    );
}
