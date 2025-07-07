import css from '@/styles/pages/agPage.module.scss'
import Header from '@/components/Assets/Header';
import Footer from '@/components/Assets/Footer';

export default function AgPage() {

  return (
    <>
      <Header />
      <main className={css.agPage}>
        <div>
          <h2>On s'était dit quoi déjà ?</h2>
          
        </div>
      </main>
      <Footer />
    </>
  );
}
