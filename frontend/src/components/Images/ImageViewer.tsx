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

        // Disable body scroll
        document.body.style.overflow = 'hidden';
        
        window.addEventListener('keydown', handleKey);
        
        return () => {
            window.removeEventListener('keydown', handleKey);
            // Re-enable body scroll
            document.body.style.overflow = '';
        };
    }, [index]);

    const [showInfo, setShowInfo] = useState(true);

    // Reset l'expansion quand on change d'image (ou pas ? l'état du panneau est peut être persistant ?)
    // On va laisser persistent pour confort utilisateur
    
    const goPrev = () => {
        setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
    };

    const goNext = () => {
        setIndex((i) => (i + 1) % images.length);
    };

    const current = images[index];
    if (!current) return null;

    const dateStr = current.uploaded_at
        ? new Date(current.uploaded_at).toLocaleDateString('fr-FR', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
          })
        : '';

    // TEMPLATE POUR TEST
    const longDescTemplate = "Voici une description longue pour tester l'affichage : Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.\n\nSuspendisse potenti. Cras mollis, sem id tincidunt vehicula, diam odio fermentum felis, eu tempor purus ligula eget lacus.";
    
    const descriptionContent = longDescTemplate;

    return (
        <div className={css.overlay}>
             <div className={css.backdrop} onClick={onClose} />
            
             <div className={css.mainContainer}>
                <div className={css.imageZone} onClick={onClose}>
                    <button className={css.closeBtn} onClick={onClose} aria-label="Fermer">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>

                    <button 
                        className={`${css.navBtn} ${css.prev}`} 
                        onClick={(e) => { e.stopPropagation(); goPrev(); }}
                        aria-label="Précédent"
                    >
                        ‹
                    </button>

                    <img 
                        src={current.image_url} 
                        alt={current.description} 
                        key={current.image_url} 
                        onClick={(e) => { e.stopPropagation(); }}
                    />

                    <button 
                        className={`${css.navBtn} ${css.next}`} 
                        onClick={(e) => { e.stopPropagation(); goNext(); }}
                        aria-label="Suivant"
                    >
                        ›
                    </button>
                    
                    {!showInfo && (
                        <button 
                            className={css.infoToggle}
                            onClick={(e) => {
                                e.stopPropagation();
                                setShowInfo(true);
                            }}
                            title="Afficher les infos"
                        >
                            i
                        </button>
                    )}

                </div>

                <div className={`${css.sidePanel} ${showInfo ? css.open : ''}`}>
                    <div className={css.panelContent}>
                        <h3>{current.description || 'Sans titre'}</h3>

                        <div className={css.desc}>
                            {descriptionContent}
                        </div>

                        <div className={css.panelFooter}>
                            <button 
                                className={css.hideInfoBtn}
                                onClick={() => setShowInfo(false)}
                            >
                                Masquer
                            </button>

                            <p className={css.meta}>
                                {dateStr}
                                {dateStr && current.tags && current.tags.length > 0 && ' • '}
                                {current.tags?.map(t => `#${t}`).join(' ')}
                            </p>
                        </div>
                    </div>
                </div>

                <div className={css.keyboardHint}>
                    Utilisez les flèches clavier
                    <span className={css.keyIcon}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>
                    </span>
                    <span className={css.keyIcon}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg>
                    </span>
                    pour naviguer
                </div>
        </div>
    </div>
    );
}
