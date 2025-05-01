import css from '@/styles/components/headers/header.module.scss'
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Link from 'next/link';
import CustomButton from '@/components/Buttons/CustomButton';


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
                {user.level >= 100 &&
                    <Link href='/'>Admin panel</Link>
                }
                { user.level >= 75 &&
                    <Link href='/'>Accès SCI</Link>
                }
                <Link href='/gallery'>Galerie</Link>
                <Link href='/profile'>Profil</Link>
                <CustomButton onClick={handleLogout}
                background='bg-gradient' textColor='txt-white'>Déconnexion</CustomButton>
            </div>
        </header>
    )
}

