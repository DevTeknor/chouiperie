'use client';

import css from '@/styles/components/assets/header.module.scss';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import CustomButton from '@/components/Buttons/CustomButton';
import ThemeToggle from '@/components/Assets/ThemeToggle';

export default function Header() {
    const router = useRouter();
    const { user, isAuthenticating, isAuthenticated, logout } = useAuth();

    async function handleLogout() {
        await logout();
    }

    if (isAuthenticating) {
        return <p>Chargement de la session...</p>;
    }

    if (!isAuthenticated || !user) {
        return null;
    }

    return (
        <header className={css.header} data-main-header>
            <h1>
                Bienvenue {user.firstname} ({user.role})
            </h1>
            <div>
                <ThemeToggle />
                {user.level >= 100 && <Link href="/">Admin panel</Link>}
                <Link href="/home">Home</Link>
                <Link href="/forum">Forum</Link>
                <Link href="/gallery">Galerie</Link>
                <Link href="/">Evènements</Link>
                <Link href="/ag">AG</Link>
                {user.level >= 75 && <Link href="/sci">SCI</Link>}
                <Link href="/profile">Profil</Link>
                <CustomButton
                    onClick={handleLogout}
                    background="bg-dark-white"
                    textColor="txt-dark-red"
                >
                    Déconnexion
                </CustomButton>
            </div>
        </header>
    );
}
