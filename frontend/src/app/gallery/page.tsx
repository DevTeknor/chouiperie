import css from '@/styles/pages/galleryPage.module.scss';
import RecentImages from '@/components/Images/RecentImages';
import AddImagesModal from '@/components/Images/AddImagesModal';

export default function GalleryPage() {
    return (
        <>
            <main className={css.galleryPage}>
                <div className={css.container}>
                    {/* Header Section */}
                    <header className={css.header}>
                        <div className={css.logoIdentity}>
                            <div className={css.logoCircle}>
                                <span>C</span>
                            </div>
                        </div>
                        <div className={css.pageTitle}>GALERIE PHOTOS</div>
                        <p className={css.description}>
                            Partagez ou découvrez les moments forts et les souvenirs de la famille en images.
                        </p>
                    </header>

                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
                        <AddImagesModal />
                    </div>
                    <RecentImages />
                </div>
            </main>
        </>
    );
}
