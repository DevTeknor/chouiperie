'use client';

import homeCss from '@/styles/pages/homePage.module.scss';
import RecentPosts from '@/components/Posts/RecentPosts';

export default function RootPage() {
    return (
        <main className={homeCss.homePage}>
            <img src="/famille-view.jpg" alt="photo de famille" />
            <h2>Dernierement...</h2>
            <RecentPosts />
        </main>
    );
}
