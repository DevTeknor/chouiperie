import css from '@/styles/components/gallery/imageCard.module.scss';
import React from 'react';

interface ImageProps {
    image_url: string;
    title?: string | null;
    description?: string | null;
    uploaded_at?: string;
    tags?: string[];
    onClick?: () => void;
}

export default function ImageCard({
    image_url,
    title,
    description,
    uploaded_at,
    tags,
    onClick,
}: ImageProps) {
    const dateStr = uploaded_at
        ? new Date(uploaded_at).toLocaleDateString('fr-FR', {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
          })
        : '';

    const getFilename = (url: string) => {
        if (!url) return 'Image';
        return url.split('/').pop() || 'Image';
    };

    const displayTitle = title || description || getFilename(image_url);

    return (
        <figure className={css.card} onClick={onClick}>
            {/* Utilisation de img standard pour compatibilité Masonry simple ou optimization Next/Image plus tard */}
            <img src={image_url} alt={description || 'Image galerie'} loading="lazy" />
            
            <figcaption className={css.overlay}>
                <strong>{displayTitle}</strong>
                <div className={css.meta}>
                    {dateStr && <time>{dateStr}</time>}
                    {tags && tags.length > 0 && (
                        <div className={css.tags}>
                            {tags.slice(0, 3).map((tag, i) => (
                                <span key={i}>#{tag}</span>
                            ))}
                            {tags.length > 3 && <span>+{tags.length - 3}</span>}
                        </div>
                    )}
                </div>
            </figcaption>
        </figure>
    );
}
