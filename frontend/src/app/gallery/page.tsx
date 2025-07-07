import { cookies } from 'next/headers';
import css from '@/styles/pages/galleryPage.module.scss'
import Header from '@/components/Assets/Header';
import CustomButton from '@/components/Buttons/CustomButton';

export default async function GalleryPage() {
    const cookieHeader = (await cookies())
      .getAll()
      .map(c => `${c.name}=${c.value}`)
      .join('; ');

    const res = await fetch(
    `http://localhost:5000/api/posts/${1}`,
    { cache: 'no-store',
      headers: {
        Cookie: cookieHeader
      }
    }
    )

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
