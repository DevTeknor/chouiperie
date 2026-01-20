'use client';

import css from '@/styles/pages/forumPage.module.scss';
import CreatePostCard from '@/components/Posts/CreatePostCard';
import RecentPosts from '@/components/Posts/RecentPosts';

import Sidebar from '@/components/Forum/Sidebar';
import { ForumProvider } from '@/context/ForumContext';

export default function ForumPage() {
    return (
        <ForumProvider>
            <main className={css.forumPage}>
                <div className={css.mainFeed}>
                    <CreatePostCard />
                    <RecentPosts />
                </div>
                <Sidebar />
            </main>
        </ForumProvider>
    );
}
