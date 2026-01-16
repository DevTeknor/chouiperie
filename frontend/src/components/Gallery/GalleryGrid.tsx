import React from 'react';
import css from '@/styles/components/gallery/galleryGrid.module.scss';
import ImageCard from './ImageCard';

import { ImageWithTags } from '@/api/image.api';

interface Props {
    images: ImageWithTags[];
    onImageClick: (index: number) => void;
}

export default function GalleryGrid({ images, onImageClick }: Props) {
    if (images.length === 0) return null;

    return (
        <div className={css.grid}>
            {images.map((img, index) => (
                <div key={`${img.image_id}-${index}`} className={css.item}>
                    <ImageCard
                        {...img}
                        description={img.description || ''}
                        uploaded_at={img.uploaded_at ? new Date(img.uploaded_at).toISOString() : undefined}
                        onClick={() => onImageClick(index)}
                    />
                </div>
            ))}
        </div>
    );
}
