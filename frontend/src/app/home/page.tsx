'use client';

import homeCss from '@/styles/pages/homePage.module.scss';
import Header from '@/components/Assets/Header';
import Footer from '@/components/Assets/Footer';
import RecentPosts from '@/components/Posts/RecentPosts';

export default function HomePage() {
    return (
        <>
            <Header />
            <main className={homeCss.homePage}>
                <img src="/famille-view.jpg" alt="photo de famille" />
                <h2>Dernierement...</h2>
                <RecentPosts />
            </main>
            <Footer />
        </>
    );
}
