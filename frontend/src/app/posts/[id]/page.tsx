import Footer from '@/components/Assets/Footer';
import Header from '@/components/Assets/Header';
import css from '@/styles/pages/postPage.module.scss';
import { cookies } from 'next/headers';
import { apiUrl } from '@/lib/api';

interface Props {
    params: { id: string };
}
interface PostData {
    post_id: number;
    title: string;
    content: string;
    uploaded_at: string;
    firstname: string;
}

export default async function PostPage({ params }: Props) {
    const cookieHeader = (await cookies())
        .getAll()
        .map((c) => `${c.name}=${c.value}`)
        .join('; ');

    const res = await fetch(apiUrl(`/api/posts/${params.id}`), {
        cache: 'no-store',
        headers: {
            Cookie: cookieHeader,
        },
    });
    if (!res.ok) throw new Error('Failed to fetch post');

    const post: PostData = await res.json();

    return (
        <>
            <Header />
            <main className={css.postPage}>
                <h2>{post.title}</h2>
                <p>{post.content}</p>
                <span>
                    Publié par {post.firstname} le{' '}
                    {new Date(post.uploaded_at).toLocaleDateString()}
                </span>
            </main>
            <Footer />
        </>
    );
}
