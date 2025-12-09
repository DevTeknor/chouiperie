'use client';

import css from '@/styles/components/images/recentImages.module.scss';
import { useEffect, useRef, useState, useCallback } from 'react';
import { apiUrl } from '@/lib/api';
import ImageViewer from '@/components/Images/ImageViewer';

interface ImageData {
    image_id: number;
    image_url: string;
    description: string;
    uploaded_at?: string;
    tags?: string[];
}

const PAGE_SIZE = 12; // nombre de photos à charger par page
const BOTTOM_THRESHOLD = 80; // px avant le bas

export default function RecentImages() {
    const [images, setImages] = useState<ImageData[]>([]);
    const [offset, setOffset] = useState(0);
    const [hasMore, setHasMore] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const loadingRef = useRef(false);
    const [viewerIndex, setViewerIndex] = useState<number | null>(null);

    const loadMore = useCallback(async () => {
        if (loadingRef.current || !hasMore) return;
        loadingRef.current = true;
        setIsLoading(true);
        try {
            const res = await fetch(
                `${apiUrl(
                    '/api/images/recent'
                )}?offset=${offset}&limit=${PAGE_SIZE}`,
                {
                    method: 'GET',
                    credentials: 'include',
                    cache: 'no-store',
                }
            );
            if (!res.ok) {
                throw new Error(`Back status: ${res.status}`);
            }
            const data: ImageData[] = await res.json();

            setImages((prev) => {
                const seen = new Set(prev.map((i) => i.image_id));
                const merged = [...prev];
                data.forEach((d) => {
                    if (!seen.has(d.image_id)) {
                        merged.push(d);
                    }
                });
                return merged;
            });
            setOffset((prev) => prev + data.length);
            if (data.length < PAGE_SIZE) {
                setHasMore(false);
            }
        } catch (err) {
            console.error('Impossible de charger les images :', err);
        } finally {
            loadingRef.current = false;
            setIsLoading(false);
        }
    }, [offset, hasMore]);

    useEffect(() => {
        loadMore();
    }, []); // initial

    useEffect(() => {
        const onScroll = () => {
            const scrollPos =
                window.innerHeight + window.scrollY + BOTTOM_THRESHOLD;
            const docHeight =
                document.documentElement.scrollHeight ||
                document.body.scrollHeight;
            if (scrollPos >= docHeight) {
                loadMore();
            }
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, [loadMore]);

    if (images.length === 0 && isLoading) {
        return <p>Chargement des images...</p>;
    }

    return (
        <>
            <article className={css.recentImages}>
                {images.map((img, i) => (
                    <figure key={img.image_id} onClick={() => setViewerIndex(i)}>
                        <img src={img.image_url} alt={img.description} />
                        <div className={css.overlay}>
                            <strong>
                                {img.description || 'Sans description'}
                            </strong>
                            {img.uploaded_at && (
                                <span>
                                    {new Date(img.uploaded_at).toLocaleDateString()}
                                </span>
                            )}
                            {img.tags && img.tags.length > 0 && (
                                <span>Tags : {img.tags.join(', ')}</span>
                            )}
                        </div>
                    </figure>
                ))}
            </article>
            {isLoading && <p className={css.loading}>Chargement...</p>}
            {!hasMore && (
                <p className={css.loading}>Toutes les images sont affichées.</p>
            )}
            {viewerIndex !== null && (
                <ImageViewer
                    images={images}
                    startIndex={viewerIndex}
                    onClose={() => setViewerIndex(null)}
                />
            )}
        </>
    );
}
