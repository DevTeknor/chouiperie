'use client';

import css from '@/styles/pages/forumPage.module.scss';
import Header from '@/components/Assets/Header';
import Footer from '@/components/Assets/Footer';
import RecentPosts from '@/components/Posts/RecentPosts';
import AddPostModal from '@/components/Posts/AddPostModal';
import { useState } from 'react';

export default function ForumPage() {
    const [refreshKey, setRefreshKey] = useState(0);

    const handlePostCreated = () => {
        setRefreshKey(prev => prev + 1);
    };

    return (
        <>
            <Header />
            <main className={css.forumPage}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <h2>Qui dit quoi ?</h2>
                    <AddPostModal onPostCreated={handlePostCreated} />
                </div>
                <RecentPosts key={refreshKey} />
            </main>
            <Footer />
        </>
    );
}
