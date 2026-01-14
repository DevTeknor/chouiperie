import React from 'react';
import css from '@/styles/components/gallery/galleryGrid.module.scss';
import ImageCard from './ImageCard';

interface ImageData {
    image_id: number;
    image_url: string;
    description: string;
    uploaded_at?: string;
    tags?: string[];
}

interface Props {
    images: ImageData[];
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
                        onClick={() => onImageClick(index)}
                    />
                </div>
            ))}
        </div>
    );
}
