import css from '@/styles/components/assets/header.module.scss'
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
            {/* <h1>Bienvenue {user.firstname} ({user.role})</h1> */}
            <h1>Bienvenue sur la Chouiperie !</h1>
            <div>
                {user.level >= 100 &&
                    <Link href='/'>Admin panel</Link>
                }
                <Link href='/'>Home</Link>
                <Link href='/gallery'>Forum</Link>
                <Link href='/gallery'>Galerie</Link>
                <Link href='/gallery'>Evènements</Link>
                <Link href='/gallery'>AG</Link>
                { user.level >= 75 &&
                    <Link href='/'>SCI</Link>
                }
                <Link href='/profile'>Profil</Link>
                <CustomButton onClick={handleLogout}
                background='bg-gradient' textColor='txt-white'>Déconnexion</CustomButton>
            </div>
        </header>
    )
}

