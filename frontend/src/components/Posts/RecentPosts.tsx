'use client';

import css from '@/styles/components/posts/recentPosts.module.scss';
import Post from '@/components/Posts/Post';
import { useEffect, useState } from 'react';
import Link from 'next/link';

interface PostData {
    post_id: number;
    title: string;
    content: string;
    uploaded_at: string;
    firstname: string;
}

export default function RecentPosts() {
    const [posts, setPosts] = useState<PostData[]>([]);

    useEffect(() => {
        async function loadRecent() {
            try {
                const res = await fetch(
                    'http://90.90.109.18:5000/api/posts/recent',
                    {
                        method: 'GET',
                        credentials: 'include',
                    }
                );
                if (!res.ok) {
                    throw new Error(`status: ${res.status}`);
                }
                const data: PostData[] = await res.json();
                setPosts(data);
            } catch (err) {
                console.error('Impossible de charger les posts :', err);
                setPosts([]);
            }
        }
        loadRecent();
    }, []);

    if (posts.length === 0) {
        return <p>Aucune publication n'est disponible pour le moment.</p>;
    }

    return (
        <article className={css.recentPosts}>
            {posts.map((post) => (
                <Link key={post.post_id} href={`/posts/${post.post_id}`}>
                    <Post
                        key={post.post_id}
                        title={post.title}
                        content={post.content}
                        date={new Date(post.uploaded_at).toLocaleDateString()}
                        user={post.firstname}
                    />
                </Link>
            ))}
        </article>
    );
}
