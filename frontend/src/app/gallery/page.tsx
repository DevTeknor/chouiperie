import css from '@/styles/pages/galleryPage.module.scss'
import Header from '@/components/Assets/Header';
import CustomButton from '@/components/Buttons/CustomButton';
import RecentImages from '@/components/Images/RecentImages';

export default function GalleryPage() {

  return (
    <>
      <Header />
      <main className={css.galleryPage}>
          <div>
            <h2>Les photos Chouipe</h2>
             <CustomButton textColor='txt-dark-white' background='bg-dark-red' link='/gallery/add'>Publier une image</CustomButton>
          </div>
          <RecentImages />
      </main>
    </>
  );
}
