'use client';

import css from '@/styles/components/images/recentImages.module.scss';
import { useEffect, useRef, useState } from 'react';
import { apiUrl } from '@/lib/api';
import ImageViewer from '@/components/Images/ImageViewer';

interface ImageData {
    image_id: number;
    image_url: string;
    description: string;
    uploaded_at?: string;
    tags?: string[];
}

const PAGE_SIZE = 12;
const BOTTOM_THRESHOLD = 80;

export default function RecentImages() {
    const [images, setImages] = useState<ImageData[]>([]);
    const [hasMore, setHasMore] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const loadingRef = useRef(false);
    const [viewerIndex, setViewerIndex] = useState<number | null>(null);
    const [filters, setFilters] = useState({
        search: '',
        year: '',
        month: '',
    });
    const filtersRef = useRef(filters);
    const initialized = useRef(false);

    const fetchPage = async (offset: number, append: boolean) => {
        if (loadingRef.current) return;
        loadingRef.current = true;
        setIsLoading(true);
        try {
            const params = new URLSearchParams();
            params.set('offset', String(offset));
            params.set('limit', String(PAGE_SIZE));
            if (filtersRef.current.search.trim()) {
                params.set('search', filtersRef.current.search.trim());
            }
            if (filtersRef.current.year) {
                params.set('year', filtersRef.current.year);
            }
            if (filtersRef.current.month) {
                params.set('month', filtersRef.current.month);
            }

            const res = await fetch(
                `${apiUrl('/api/images/recent')}?${params.toString()}`,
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
                const base = append ? prev : [];
                const seen = new Set(base.map((i) => i.image_id));
                const merged = [...base];
                data.forEach((d) => {
                    if (!seen.has(d.image_id)) merged.push(d);
                });
                return merged;
            });
            if (data.length < PAGE_SIZE) {
                setHasMore(false);
            }
        } catch (err) {
            console.error('Impossible de charger les images :', err);
        } finally {
            loadingRef.current = false;
            setIsLoading(false);
        }
    };

    // Initial load
    useEffect(() => {
        fetchPage(0, false);
    }, []);

    // When filters change: reset and fetch from 0
    useEffect(() => {
        if (!initialized.current) {
            initialized.current = true;
            filtersRef.current = filters;
            return;
        }
        filtersRef.current = filters;
        setImages([]);
        setHasMore(true);
        fetchPage(0, false);
    }, [filters]);

    // Infinite scroll
    useEffect(() => {
        const onScroll = () => {
            if (!hasMore || loadingRef.current) return;
            const scrollPos =
                window.innerHeight + window.scrollY + BOTTOM_THRESHOLD;
            const docHeight =
                document.documentElement.scrollHeight ||
                document.body.scrollHeight;
            if (scrollPos >= docHeight) {
                fetchPage(images.length, true);
            }
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, [images.length, hasMore]);

    return (
        <>
            <form
                className={css.filters}
                onSubmit={(e) => {
                    e.preventDefault();
                }}
            >
                <div>
                    <label>
                        Recherche (description, fichier, tags)
                        <input
                            type="text"
                            value={filters.search}
                            onChange={(e) =>
                                setFilters((prev) => ({
                                    ...prev,
                                    search: e.target.value,
                                }))
                            }
                            placeholder="Mot-clé..."
                        />
                    </label>
                </div>
                <div>
                    <label>
                        Année
                        <select
                            value={filters.year}
                            onChange={(e) =>
                                setFilters((prev) => ({
                                    ...prev,
                                    year: e.target.value,
                                }))
                            }
                        >
                            <option value="">Toutes</option>
                            {Array.from({ length: 6 }).map((_, idx) => {
                                const y = new Date().getFullYear() - idx;
                                return (
                                    <option key={y} value={y}>
                                        {y}
                                    </option>
                                );
                            })}
                        </select>
                    </label>
                </div>
                <div>
                    <label>
                        Mois
                        <select
                            value={filters.month}
                            onChange={(e) =>
                                setFilters((prev) => ({
                                    ...prev,
                                    month: e.target.value,
                                }))
                            }
                        >
                            <option value="">Tous</option>
                            {Array.from({ length: 12 }).map((_, idx) => {
                                const m = idx + 1;
                                return (
                                    <option key={m} value={m}>
                                        {m.toString().padStart(2, '0')}
                                    </option>
                                );
                            })}
                        </select>
                    </label>
                </div>
            </form>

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
            {!hasMore && images.length > 0 && (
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
