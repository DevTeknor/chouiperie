import css from '@/styles/pages/errorPage.module.scss';
import Link from 'next/link';

export default function UnauthorizedPage() {
    return (
        <main className={css.errorPage}>
            <div>
                <h1>Erreur 401 — Non autorisé</h1>
                <p>
                    Vous n&apos;avez pas les droits pour accéder à cette page.
                </p>
                <p>
                    Vous pouvez retourner à la{' '}
                    <Link href="/">page d&apos;accueil</Link>.
                </p>
            </div>
        </main>
    );
}
