'use client';

import css from '@/styles/components/assets/footer.module.scss';
import Link from 'next/link';

export default function Footer() {
    return (
        <footer className={css.footer} data-footer>
            <div className={css.mainContent}>
                {/* Left Block: Brand */}
                <div className={css.brandSection}>
                    <div className={css.brandHeader}>
                        <div className={css.logoCircle}>V</div>
                        <h2 className={css.brandTitle}>Vandières</h2>
                    </div>
                    <p className={css.brandDesc}>
                        Préserver l'histoire du Domaine à travers le temps. Un espace numérique dédié aux archives privées et à l'évolution architecturale du site.
                    </p>
                </div>

                {/* Right Block: Navigation */}
                <div className={css.linksSection}>
                    {/* Column 1 */}
                    <div className={css.col}>
                        <h4>Navigation</h4>
                        <Link href="/home">Accueil</Link>
                        <Link href="/galeries">Galeries</Link>
                        <Link href="/documents">Documents</Link>
                    </div>

                    {/* Column 2 */}
                    <div className={css.col}>
                        <h4>Utilitaire</h4>
                        <Link href="/profile">Profil</Link>
                        <Link href="/settings">Paramètres</Link>
                        <Link href="/security">Sécurité</Link>
                    </div>

                    {/* Column 3 */}
                    <div className={css.col}>
                        <h4>Technique</h4>
                        <span className={css.technicalText}>API V2.4.8</span>
                        <span className={css.technicalText}>BUILD ID: #VND-2026-001</span>
                    </div>
                </div>
            </div>

            <div className={css.separator}></div>

            <div className={css.bottomBar}>
                <div className={css.copyright}>
                    © 2026 TOUS DROITS RÉSERVÉS DOMAINE DE VANDIÈRES
                </div>
                <div className={css.bottomLinks}>
                    <Link href="/privacy">CONFIDENTIALITÉ</Link>
                    <a href="mailto:admin@vandieres.com">CONTACT ADMIN</a>
                </div>
            </div>
        </footer>
    );
}
