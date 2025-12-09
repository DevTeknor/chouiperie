'use client';

import { useAuth } from '@/hooks/useAuth';
import css from '@/styles/components/assets/footer.module.scss';
import Link from 'next/link';

export default function Footer() {
    const { logout } = useAuth();

    async function handleLogout() {
        await logout();
    }

    return (
        <footer className={css.footer} data-footer>
            <div>
                <Link href="/rgpd">Mentions légales</Link>
                <p>© 2025 - Chouiperie</p>
            </div>
            <div>
                <p>Une suggestion ?</p>
                <p>Un problème ?</p>
                <a href="mailto: gaelchouipebreus@gmail.com">Contactez-moi !</a>
            </div>
            <div>
                <Link href="/profile">Profil</Link>
                <a onClick={handleLogout}>Déconnexion</a>
            </div>
        </footer>
    );
}
