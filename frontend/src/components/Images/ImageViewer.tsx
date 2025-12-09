'use client';

import { useEffect, useState } from 'react';
import css from '@/styles/components/images/imageViewer.module.scss';

interface ImageData {
    image_id: number;
    image_url: string;
    description: string;
    uploaded_at?: string;
    tags?: string[];
}

interface Props {
    images: ImageData[];
    startIndex: number;
    onClose: () => void;
}

export default function ImageViewer({ images, startIndex, onClose }: Props) {
    const [index, setIndex] = useState(startIndex);

    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowRight') goNext();
            if (e.key === 'ArrowLeft') goPrev();
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [index]);

    const goPrev = () => {
        setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
    };

    const goNext = () => {
        setIndex((i) => (i + 1) % images.length);
    };

    const current = images[index];
    if (!current) return null;

    const dateStr = current.uploaded_at
        ? new Date(current.uploaded_at).toLocaleString()
        : '';

    return (
        <div className={css.viewerOverlay}>
            <div className={css.backdrop} onClick={onClose} />
            <div className={css.viewer}>
                <button className={css.close} onClick={onClose}>
                    ✕
                </button>
                <div className={css.content}>
                    <button className={css.nav} onClick={goPrev} aria-label="Précédent">
                        ◀
                    </button>
                    <img src={current.image_url} alt={current.description} />
                    <button className={css.nav} onClick={goNext} aria-label="Suivant">
                        ▶
                    </button>
                </div>
                <div className={css.info}>
                    <p className={css.desc}>{current.description || 'Sans description'}</p>
                    {dateStr && <p className={css.meta}>Ajoutée le {dateStr}</p>}
                    {current.tags && current.tags.length > 0 && (
                        <p className={css.meta}>
                            Tags : {current.tags.join(', ')}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}
