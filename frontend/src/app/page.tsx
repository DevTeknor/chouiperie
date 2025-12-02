'use client';

import authCss from '@/styles/pages/authPage.module.scss';
import homeCss from '@/styles/pages/homePage.module.scss';
import { useState, useEffect, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Assets/Header';
import { useAuth } from '@/hooks/useAuth';
import CustomButton from '@/components/Buttons/CustomButton';
import RecentPosts from '@/components/Posts/RecentPosts';
import Footer from '@/components/Assets/Footer';

export default function HomePage() {
    const { refetchUser } = useAuth();
    const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(
        null
    );
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const router = useRouter();

    useEffect(() => {
        async function checkAuth() {
            const res = await fetch('http://192.168.1.30:5000/home', {
                method: 'GET',
                credentials: 'include',
            });

            if (res.ok) {
                setIsAuthenticated(true);
            } else {
                setIsAuthenticated(false);
            }
        }

        checkAuth();
    }, []);

    async function handleLogin(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const res = await fetch('http://192.168.1.30:5000/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ email, password }),
        });

        if (res.ok) {
            setIsAuthenticated(true);
            const data = await fetch('http://192.168.1.30:5000/home', {
                method: 'GET',
                credentials: 'include',
            }).then((res) => res.json());

            await refetchUser();
            router.push('/');
        } else {
            alert('Identifiants invalides');
        }
    }

    if (isAuthenticated === null) {
        return <div>Chargement...</div>;
    }

    if (!isAuthenticated) {
        return (
            <main className={authCss.authPage}>
                <h1>La Chouiperie</h1>
                <article>
                    <form onSubmit={handleLogin}>
                        <h2>Se connecter</h2>
                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <input
                            type="password"
                            placeholder="Mot de passe"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <CustomButton
                            type="submit"
                            textColor="txt-dark-red"
                            background="bg-dark-white"
                        >
                            Connexion
                        </CustomButton>
                    </form>
                    <img
                        src="/vandieres.jpg"
                        alt="vandieres landing page image"
                    />
                </article>
            </main>
        );
    }

    return (
        <>
            <Header />
            <main className={homeCss.homePage}>
                <img src="/famille-view.jpg" alt="photo de famille" />

                <h2>Dernièrement...</h2>
                <RecentPosts />
            </main>
            <Footer />
        </>
    );
}
