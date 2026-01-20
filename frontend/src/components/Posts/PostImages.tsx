'use client';

import { useState } from 'react';
import ImageViewer from '@/components/Images/ImageViewer';
import css from '@/styles/components/posts/postImages.module.scss';

interface Image {
    image_id: number;
    image_url: string;
    title?: string;
    description?: string;
    tags?: string;
}

interface Props {
    images: Image[];
}

export default function PostImages({ images }: Props) {
    const [viewerIndex, setViewerIndex] = useState<number | null>(null);

    if (!images || images.length === 0) return null;

    // Convert to ImageViewer format
    const viewerImages = images.map(img => ({
        image_id: img.image_id,
        image_url: img.image_url,
        title: img.title || null,
        description: img.description || '',
        tags: img.tags ? img.tags.split(',') : [],
        uploaded_at: '', // Not needed for viewer usually
        user_id: 0,
        filename: '',
    }));

    const handleImageClick = (index: number, e: React.MouseEvent) => {
        e.stopPropagation();
        setViewerIndex(index);
    };

    const closeViewer = () => setViewerIndex(null);

    return (
        <div className={css.imagesContainer} onClick={(e) => e.stopPropagation()}>
            <div className={css.imageStrip}>
                {images.slice(0, 5).map((img, index) => (
                     <div 
                        key={img.image_id} 
                        className={css.imageWrapper}
                        onClick={(e) => handleImageClick(index, e)}
                    >
                        <img src={img.image_url} alt={img.description || `Image ${index + 1}`} loading="lazy" />
                        {index === 4 && images.length > 5 && (
                            <div className={css.overlay}>
                                <span>+{images.length - 5}</span>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {viewerIndex !== null && (
                <ImageViewer 
                    images={viewerImages as any} 
                    startIndex={viewerIndex}
                    onClose={closeViewer}
                />
            )}
        </div>
    );
}
