'use client';

import homeCss from '@/styles/pages/homePage.module.scss';
import Header from '@/components/Assets/Header';
import Footer from '@/components/Assets/Footer';
import RecentPosts from '@/components/Posts/RecentPosts';
import { useAuth } from '@/hooks/useAuth';

export default function HomePage() {
    const { user, isAuthenticating } = useAuth();

    if (isAuthenticating) {
        return <div>Chargement...</div>;
    }

    if (!user) {
        return (
            <main className={homeCss.homePage}>
                <h2>401 - Accès non autorisé</h2>
                <p>Merci de vous connecter pour accéder à cette page.</p>
            </main>
        );
    }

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
