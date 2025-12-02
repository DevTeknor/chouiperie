'use client';

import css from '@/styles/components/images/recentImages.module.scss';
import { useEffect, useState } from 'react';

interface ImageData {
    image_url: string;
    description: string;
}

export default function RecentImages() {
    const [images, setImages] = useState<ImageData[]>([]);

    useEffect(() => {
        async function loadRecent() {
            try {
                const res = await fetch(
                    'http://90.90.109.18:5000/api/images/recent',
                    {
                        method: 'GET',
                        credentials: 'include',
                    }
                );
                if (!res.ok) {
                    throw new Error(`Back status: ${res.status}`);
                }
                const data: ImageData[] = await res.json();
                setImages(data);

                if (images.length === 0) {
                    return <p>Aucune image à afficher.</p>;
                }

                console.log('Images chargées:', data);
            } catch (err) {
                console.error('Impossible de charger les images :', err);
                setImages([]);
            }
        }
        loadRecent();
    }, []);

    return (
        <article className={css.recentImages}>
            {images.map((img, i) => (
                <figure key={i}>
                    <img src={img.image_url} alt={img.description} />
                    {/* <figcaption>{img.description}</figcaption> */}
                </figure>
            ))}
        </article>
    );
}
