'use client';

import { useEffect, useRef, useState } from 'react';
import ImageViewer from '@/components/Images/ImageViewer';
import GalleryFilters from '@/components/Gallery/GalleryFilters';
import GalleryGrid from '@/components/Gallery/GalleryGrid';
import { ImageWithTags, imageApi } from '@/api/image.api';

const PAGE_SIZE = 12;
const BOTTOM_THRESHOLD = 200;

export default function RecentImages() {
    // Utilize shared type
    const [images, setImages] = useState<ImageWithTags[]>([]);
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
            const data = await imageApi.getRecentImages(
                PAGE_SIZE,
                offset,
                {
                    search: filtersRef.current.search.trim(),
                    year: filtersRef.current.year ? parseInt(filtersRef.current.year) : undefined,
                    month: filtersRef.current.month ? parseInt(filtersRef.current.month) : undefined,
                }
            );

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
        const timeoutId = setTimeout(() => {
            filtersRef.current = filters;
            setImages([]);
            setHasMore(true);
            loadingRef.current = false;
            fetchPage(0, false);
        }, 300);
        return () => clearTimeout(timeoutId);
    }, [filters]);

    // Infinite scroll with throttle
    useEffect(() => {
        let ticking = false;

        const onScroll = () => {
            if (!hasMore || loadingRef.current) return;
            
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const scrollPos = window.innerHeight + window.scrollY + BOTTOM_THRESHOLD;
                    const docHeight = document.documentElement.scrollHeight || document.body.scrollHeight;
                    
                    if (scrollPos >= docHeight) {
                        fetchPage(images.length, true);
                    }
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, [images.length, hasMore]);

    return (
        <section style={{ width: '100%', marginBottom: '4rem' }}>
            <GalleryFilters 
                filters={filters} 
                onChange={setFilters} 
            />

            <GalleryGrid 
                images={images} 
                onImageClick={setViewerIndex} 
            />

            {isLoading && (
                <div style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>
                    Chargement...
                </div>
            )}
            
            {!hasMore && images.length > 0 && (
                <div style={{ textAlign: 'center', padding: '2rem', color: '#999', fontSize: '0.9rem' }}>
                    Fin de la galerie
                </div>
            )}

            {!isLoading && images.length === 0 && (
                <div style={{ textAlign: 'center', padding: '4rem', color: '#666' }}>
                    Aucune image trouvée.
                </div>
            )}

            {viewerIndex !== null && (
                <ImageViewer
                    images={images}
                    startIndex={viewerIndex}
                    onClose={() => setViewerIndex(null)}
                />
            )}
        </section>
    );
}
