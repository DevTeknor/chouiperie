import css from '@/styles/pages/profilePage.module.scss'
import Header from '@/components/Assets/Header';
import Footer from '@/components/Assets/Footer';

export default function ProfilePage() {

  return (
    <>
      <Header />
      <main className={css.profilePage}>
        <h2>Profil</h2>
      </main>
      <Footer />
    </>
  );
}
