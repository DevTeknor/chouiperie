'use client';

import css from '@/styles/pages/forumPage.module.scss';
import CreatePostCard from '@/components/Posts/CreatePostCard';
import SocialPostCard from '@/components/Posts/SocialPostCard';
import { PostWithUser } from '@/api/post.api';

export default function ForumPage() {
    // Mock Data for Image 2
    const post1 = {
        post_id: 101,
        user_id: 1,
        title: "Question sur le potager",
        content: "Est-ce que quelqu'un sait quand planter les tomates cette année ? Il fait encore un peu froid non ? Je prévois de réorganiser la parcelle nord du château.",
        firstname: "Marie",
        lastname: "Curie",
        uploaded_at: new Date("2026-01-03T10:00:00Z"), // 03/01/2026
        like_count: 3,
        reply_count: 3,
        is_liked_by_me: true,
        image_urls: []
    } as any as PostWithUser;

    // Mock Data for Image 3
    const post2 = {
        post_id: 102,
        user_id: 2,
        title: "Lorem Ipsum",
        content: "Test de contenu long pour voir la mise en page... Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
        firstname: "Thomas",
        lastname: "Pesquet",
        uploaded_at: new Date("2026-01-04T14:30:00Z"), // 04/01/2026
        like_count: 1,
        reply_count: 0,
        is_liked_by_me: true, // Image shows heart filled? Image 3 heart is filled "1".
        image_urls: []
    } as any as PostWithUser;

    return (
        <main className={css.forumPage}>
            <CreatePostCard />
            
            <SocialPostCard post={post1} />
            <SocialPostCard post={post2} />

            <div className={css.archiveLink}>
                Charger les archives
            </div>
        </main>
    );
}
