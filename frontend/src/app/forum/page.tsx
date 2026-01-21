'use client';

import css from '@/styles/pages/forumPage.module.scss';
import CreatePostCard from '@/components/Posts/CreatePostCard';
import RecentPosts from '@/components/Posts/RecentPosts';
import { postApi } from '@/api/post.api';
import React from 'react';

import Sidebar from '@/components/Forum/Sidebar';
import { ForumProvider } from '@/context/ForumContext';

export default function ForumPage() {
    const [posts, setPosts] = React.useState<any[]>([]);
    const [loading, setLoading] = React.useState(true);
    const [loadingMore, setLoadingMore] = React.useState(false);
    const [offset, setOffset] = React.useState(0);
    const [hasMore, setHasMore] = React.useState(true);
    const LIMIT = 5;

    React.useEffect(() => {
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

    return (
        <ForumProvider>
            <main className={css.forumPage}>
                <div className={css.container}>
                    {/* Header Section */}
                    <header className={css.header}>
                        <div className={css.logoIdentity}>
                            <div className={css.logoCircle}>
                                <span>C</span>
                            </div>
                        </div>
                        <div className={css.pageTitle}>FORUM DE DISCUSSION</div>
                        <p className={css.description}>
                            Partagez vos idées, posez vos questions et échangez avec la Chouiperie !
                        </p>
                    </header>

                    <div className={css.mainFeed}>
                        <CreatePostCard />
                        {loading && posts.length === 0 ? (
                             <div>Chargement...</div>
                        ) : (
                            <RecentPosts posts={posts} />
                        )}
                    </div>
                    <Sidebar />
                    
                    {/* Archive Link moved here to span full width */}
                    {hasMore && (
                        <div className={css.archiveLink} onClick={loadMore} style={{ gridColumn: '1 / -1' }}>
                            {loadingMore ? 'Chargement...' : 'Charger les archives'}
                        </div>
                    )}
                </div>
            </main>
        </ForumProvider>
    );
}
