'use client';

import authCss from '@/styles/pages/authPage.module.scss';
import { useState, useEffect, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import CustomButton from '@/components/Buttons/CustomButton';
import { apiUrl } from '@/lib/api';

export default function AuthPage() {
    const { user, isAuthenticating, refetchUser } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();

    useEffect(() => {
        if (!isAuthenticating && user) {
            router.replace('/home');
        }
    }, [isAuthenticating, user, router]);

    const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const res = await fetch(apiUrl('/api/auth/login'), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ email, password }),
        });

        if (res.ok) {
            await refetchUser();
            router.push('/home');
        } else {
            alert('Identifiants invalides');
        }
    };

    if (isAuthenticating) {
        return <div>Chargement...</div>;
    }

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
                <img src="/vandieres.jpg" alt="vandieres landing page image" />
            </article>
        </main>
    );
}
