import css from '@/styles/pages/galleryPage.module.scss';
import Header from '@/components/Assets/Header';
import RecentImages from '@/components/Images/RecentImages';
import AddImagesModal from '@/components/Images/AddImagesModal';
import Footer from '@/components/Assets/Footer';

export default function GalleryPage() {
    return (
        <>
            <Header />
            <main className={css.galleryPage}>
                <div>
                    <h2>Mais quel art !</h2>
                    <AddImagesModal />
                </div>
                <RecentImages />
            </main>
            <Footer />
        </>
    );
}
