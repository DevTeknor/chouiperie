'use client';

import Footer from '@/components/Assets/Footer';
import Header from '@/components/Assets/Header';
import css from '@/styles/pages/addpostPage.module.scss';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { cookies } from 'next/headers';
import CustomButton from '@/components/Buttons/CustomButton';

export default function AddPostPage() {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [error, setError] = useState('');
    const router = useRouter();

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setError('');

        if (!title || !content) {
            setError('Titre et contenu sont obligatoires');
            return;
        }

        try {
            const res = await fetch(
                'http://192.168.1.30:5000/api/posts/create',
                {
                    method: 'POST',
                    credentials: 'include',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ title, content }),
                }
            );

            if (!res.ok) {
                const err = await res.json().catch(() => ({}));
                throw new Error(err.error || `Status ${res.status}`);
            }

            router.push('/forum');
        } catch (err: any) {
            console.error('Impossible de créer le post :', err);
            setError(err.message);
        }
    }

    return (
        <>
            <Header />
            <main className={css.addpostPage}>
                <h2>Publier un message</h2>

                <form onSubmit={handleSubmit}>
                    <label>
                        Titre
                        <br />
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                    </label>
                    <label>
                        Contenu
                        <br />
                        <textarea
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            required
                        />
                    </label>
                    <CustomButton
                        type="submit"
                        textColor="txt-dark-white"
                        background="bg-dark-red"
                    >
                        Publier
                    </CustomButton>
                </form>
            </main>
            <Footer />
        </>
    );
}
