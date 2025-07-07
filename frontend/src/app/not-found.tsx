import css from '@/styles/pages/errorPage.module.scss';
import Link from 'next/link';

export default function NotFoundPage() {
    return (
        <main className={css.errorPage}>
            <div>
                <h1>Erreur 404</h1>
                <p>La page que vous cherchez n&apos;existe pas.</p>
                <p>
                    Vous pouvez retourner à la{' '}
                    <Link href="/">page d&apos;accueil</Link>.
                </p>
            </div>
        </main>
    );
}
