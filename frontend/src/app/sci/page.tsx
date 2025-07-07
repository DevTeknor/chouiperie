import css from '@/styles/pages/sciPage.module.scss'
import Header from '@/components/Assets/Header';
import Footer from '@/components/Assets/Footer';

export default function SciPage() {

  return (
    <>
      <Header />
      <main className={css.sciPage}>
        <div>
          <h2>Documents SCI</h2>
          
        </div>
      </main>
      <Footer />
    </>
  );
}
