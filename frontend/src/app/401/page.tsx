import css from '@/styles/pages/unauthorizedPage.module.scss';

export default function UnauthorizedPage() {
  return (
    <main className={css.unauthorizedPage}>
        <div>
            <h1>Erreur 401 — Non autorisé</h1>
            <p>Vous n&apos;avez pas les droits pour accéder à cette page.</p>
        </div>
    </main>
  );
}
