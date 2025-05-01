'use client';

import css from '@/styles/pages/galleryPage.module.scss'
import Header from '@/components/Headers/Header';
import CustomButton from '@/components/Buttons/CustomButton';

export default function GalleryPage() {

  return (
    <>
      <Header />
      <main className={css.galleryPage}>
        <article>
            <h2>Les photos Chouipe</h2>
        </article>
      </main>
    </>
  );
}
