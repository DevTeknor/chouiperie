'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import css from '@/styles/components/images/imageViewer.module.scss';

import { imageApi, ImageWithTags } from '@/api/image.api';

interface Props {
    images: ImageWithTags[];
    startIndex: number;
    onClose: () => void;
}

export default function ImageViewer({ images, startIndex, onClose }: Props) {
    const [index, setIndex] = useState(startIndex);
    const [mounted, setMounted] = useState(false);
    
    useEffect(() => {
        setMounted(true);
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowRight') goNext();
            if (e.key === 'ArrowLeft') goPrev();
        };

        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', handleKey);
        
        return () => {
            window.removeEventListener('keydown', handleKey);
            document.body.style.overflow = '';
        };
    }, [index]);

    const current = images[index];

    const [showInfo, setShowInfo] = useState(true);

    const goPrev = () => {
        setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
    };

    const goNext = () => {
        setIndex((i) => (i + 1) % images.length);
    };

    if (!current) return null;
    if (!mounted) return null;

    const dateStr = current.uploaded_at
        ? new Date(current.uploaded_at).toLocaleDateString('fr-FR', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
          })
        : '';
    
    const getFilename = (url: string) => {
        if (!url) return 'Image';
        return url.split('/').pop() || 'Image';
    };

    const displayTitle = current.title || getFilename(current.image_url);
    const descriptionContent = current.description || '';

    const modalContent = (
        <div className={css.overlay}>
             <div className={css.backdrop} onClick={onClose} />
            
            <div className={css.mainContainer}>
                <div className={css.imageZone} onClick={() => { onClose(); }}>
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
                        alt={current.title || current.description || ''} 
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
                        <h3>{displayTitle}</h3>

                        {current.tags && current.tags.length > 0 && (
                            <div className={css.tagsContainer}>
                                {(() => {
                                    const months = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
                                    const getPriority = (tag: string) => {
                                        if (/^\d{4}$/.test(tag)) return 0; // Année
                                        if (months.includes(tag)) return 1; // Mois
                                        return 2; // Autre
                                    };

                                    const sortedTags = [...current.tags].sort((a, b) => {
                                        const pa = getPriority(a);
                                        const pb = getPriority(b);
                                        return pa - pb;
                                    });

                                    return sortedTags.map(tag => (
                                        <span key={tag} className={css.tagChip}>{tag}</span>
                                    ));
                                })()}
                            </div>
                        )}

                        {descriptionContent && (
                            <div className={css.desc}>
                                {descriptionContent}
                            </div>
                        )}
                        
                        <div className={css.panelFooter}>
                            <button 
                                className={css.hideInfoBtn}
                                onClick={() => setShowInfo(false)}
                            >
                                Masquer
                            </button>

                            <p className={css.meta}>
                                {dateStr ? `Publiée le ${dateStr}` : ''}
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

    const container = document.getElementById('modal-root') || document.body;
    return createPortal(modalContent, container);
}
