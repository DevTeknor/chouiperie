'use client';

import css from '@/styles/components/assets/footer.module.scss';

export default function Footer() {
    return (
        <footer className={css.footer}>
            <div>
                <p>Mentions légales</p>
                <p>© 2025 - Chouiperie</p>
            </div>
            <div>
                <p>Une suggestion ?</p>
                <p>Un problème ?</p>
                <a href="mailto: gaelchouipebreus@gmail.com">Contactez-moi !</a>
            </div>
            <div>
                <p>Profil</p>
                <p>Déconnexion</p>
            </div>
        </footer>
    )
}