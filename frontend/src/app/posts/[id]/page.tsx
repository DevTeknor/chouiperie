import Footer from '@/components/Assets/Footer';
import Header from '@/components/Assets/Header';
import css from '@/styles/pages/postPage.module.scss';
import { cookies } from 'next/headers';

type ParamsPromise =
    | { params: { id: string } }
    | { params: Promise<{ id: string }> };

interface PostData {
    post_id: number;
    title: string;
    content: string;
    uploaded_at: string;
    firstname: string;
}

export default async function PostPage(props: ParamsPromise) {
    // Compatibilité: params peut être un Promise selon Turbopack
    const params =
        'then' in props.params ? await props.params : props.params;

    const cookieHeader = (await cookies())
        .getAll()
        .map((c) => `${c.name}=${c.value}`)
        .join('; ');

    const base =
        process.env.API_BASE_URL ||
        process.env.NEXT_PUBLIC_API_BASE_URL ||
        'http://localhost:5000';
    const cleanedBase = base.endsWith('/') ? base.slice(0, -1) : base;
    const url = `${cleanedBase}/api/posts/${params.id}`;

    const res = await fetch(url, {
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
