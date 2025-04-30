import css from '@/styles/components/headers/header.module.scss'
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Link from 'next/link';


export default function Header() {
    const router = useRouter();
    const { user, isAuthenticating, isAuthenticated, logout } = useAuth();

    async function handleLogout() {
        await logout();
        router.push('/');     
      }

      if (isAuthenticating) {
        return <p>Chargement de la session...</p>;
      }

      if (!isAuthenticated || !user) {
        return null;
      }


    return (
        <header className={css.header}>
            <h1>Bienvenue {user.firstname} ({user.role})</h1>
            <div>
                {user.role === 'admin' ? (
                    <>
                        <Link href='/'>Admin panel</Link>
                        <Link href='/'>Accès SCI</Link>
                    </>
                ) : user.role === 'sci' ? (
                    <Link href='/'>Accès SCI</Link>
                ) : (null)}
                <Link href='/'>Galerie</Link>
                <Link href='/'>Profil</Link>
                <button onClick={handleLogout}>Déconnexion</button>
            </div>
        </header>
    )
}

