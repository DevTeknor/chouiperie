'use client';

import Footer from '@/components/Assets/Footer';
import Header from '@/components/Assets/Header';
import css from '@/styles/pages/addpostPage.module.scss';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import CustomButton from '@/components/Buttons/CustomButton';
import { apiUrl } from '@/lib/api';
import AddImagesModal from '@/components/Images/AddImagesModal';
import ImageViewer from '@/components/Images/ImageViewer';

export default function AddPostPage() {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [error, setError] = useState('');
    const [attachments, setAttachments] = useState<
        { imageId: number; imageUrl: string; description: string; tags: string[] }[]
    >([]);
    const [viewerIndex, setViewerIndex] = useState<number | null>(null);
    const router = useRouter();

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setError('');

        if (!title || !content) {
            setError('Titre et contenu sont obligatoires');
            return;
        }

        try {
            const res = await fetch(apiUrl('/api/posts/create'), {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ title, content }),
            });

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
                <div className={css.attachments}>
                    <AddImagesModal
                        buttonLabel="Joindre des images"
                        redirectOnSuccess={false}
                        onUpload={(items) =>
                            setAttachments((prev) => [...prev, ...items])
                        }
                    />
                    {attachments.length > 0 && (
                        <div className={css.previewGrid}>
                            {attachments.map((att, idx) => (
                                <figure
                                    key={att.imageId}
                                    onClick={() => setViewerIndex(idx)}
                                >
                                    <img src={att.imageUrl} alt={att.description} />
                                    <figcaption>
                                        {att.description || 'Sans description'}
                                    </figcaption>
                                </figure>
                            ))}
                        </div>
                    )}
                </div>
            </main>
            {viewerIndex !== null && (
                <ImageViewer
                    images={attachments.map((a) => ({
                        image_id: a.imageId,
                        image_url: a.imageUrl,
                        description: a.description,
                        tags: a.tags,
                        uploaded_at: '',
                    }))}
                    startIndex={viewerIndex}
                    onClose={() => setViewerIndex(null)}
                />
            )}
            <Footer />
        </>
    );
}
