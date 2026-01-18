import css from '@/styles/pages/galleryPage.module.scss';
import RecentImages from '@/components/Images/RecentImages';
import AddImagesModal from '@/components/Images/AddImagesModal';

export default function GalleryPage() {
    return (
        <>
            <main className={css.galleryPage}>
                <div>
                    <h2>Mais quel art !</h2>
                    <AddImagesModal />
                </div>
                <RecentImages />
            </main>
        </>
    );
}
