'use client';

import { FormEvent, useState } from 'react';
import React from 'react';
import CustomButton from '@/components/Buttons/CustomButton';
import css from '@/styles/components/images/addImagesModal.module.scss';
import SvgClose from '@/components/Icons/SvgClose';
import { apiUrl } from '@/lib/api';
import { fetchWithAuth } from '@/lib/apiClient';

interface UploadedItem {
    imageId: number;
    imageUrl: string;
    description: string;
    tags: string[];
}

interface Props {
    onUpload?: (items: UploadedItem[]) => void;
    buttonLabel?: string;
    redirectOnSuccess?: boolean;
}

export default function AddImagesModal({
    onUpload,
    buttonLabel = 'Publier des images',
    redirectOnSuccess = true,
}: Props) {
    const [isOpen, setIsOpen] = useState(false);
    const [files, setFiles] = useState<File[]>([]);
    const [meta, setMeta] = useState<{ description: string; tags: string }[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [stripStartIndex, setStripStartIndex] = useState(0);
    
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    // Items in strip = Images + Add Button
    const totalItems = files.length + 1; 
    const VISIBLE_COUNT = 3;

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        if (!files.length) return;

        const normalizedMeta = files.map((_, idx) => ({
            description: meta[idx]?.description || '',
            tags: meta[idx]?.tags || '',
        }));

        const form = new FormData();
        files.forEach((f) => form.append('images', f));
        form.append('meta', JSON.stringify(normalizedMeta.map(m => ({
            description: m.description,
            tags: m.tags.split(',').map(t => t.trim()).filter(Boolean)
        }))));

        const res = await fetchWithAuth(apiUrl('/api/images/upload'), {
            method: 'POST',
            body: form,
        });

        if (!res.ok) {
            alert('Erreur lors de l’envoi des images');
            return;
        }

        const payload = await res.json().catch(() => null);
        if (payload?.items && onUpload) {
            onUpload(payload.items);
        }

        resetState();
        alert('Images ajoutées avec succès !');
        if (redirectOnSuccess && typeof window !== 'undefined') {
            window.location.href = '/gallery';
        }
    }

    const resetState = () => {
        setIsOpen(false);
        setFiles([]);
        setMeta([]);
        setCurrentIndex(0);
        setStripStartIndex(0);
    };

    const handleFilesChange = (fileList: FileList | null) => {
        if (!fileList) return;
        const newFiles = Array.from(fileList);
        
        setFiles(prev => [...prev, ...newFiles]);
        setMeta(prev => [
            ...prev,
            ...newFiles.map(() => ({ description: '', tags: '' }))
        ]);
        
        // If it was empty, select the first new one
        if (files.length === 0) {
            setCurrentIndex(0);
        }
    };

    const handleRemoveCurrent = () => {
        setFiles((prev) => prev.filter((_, i) => i !== currentIndex));
        setMeta((prev) => prev.filter((_, i) => i !== currentIndex));
        
        if (currentIndex >= files.length - 1) {
            setCurrentIndex(Math.max(0, files.length - 2));
        }
    };

    const handleMetaChange = (
        field: 'description' | 'tags',
        value: string
    ) => {
        setMeta((prev) => {
            const next = [...prev];
            if (!next[currentIndex]) return prev;
            next[currentIndex] = {
                ...next[currentIndex],
                [field]: value,
            };
            return next;
        });
    };

    const triggerFileInput = () => {
        fileInputRef.current?.click();
    };

    // Strip Navigation
    const scrollStrip = (direction: 'left' | 'right') => {
        if (direction === 'left') {
            setStripStartIndex(Math.max(0, stripStartIndex - 1));
        } else {
            setStripStartIndex(Math.min(totalItems - VISIBLE_COUNT, stripStartIndex + 1));
        }
    };

    const visibleIndices = [];
    for (let i = stripStartIndex; i < Math.min(stripStartIndex + VISIBLE_COUNT, totalItems); i++) {
        visibleIndices.push(i);
    }
    
    const canScrollLeft = stripStartIndex > 0;
    const canScrollRight = stripStartIndex + VISIBLE_COUNT < totalItems;

    const goPrev = () => {
        setCurrentIndex((i) => (i === 0 ? files.length - 1 : i - 1));
    };

    const goNext = () => {
        setCurrentIndex((i) => (i + 1) % files.length);
    };

    return (
        <div className={css.addImagesModal}>
            <CustomButton
                className={css.triggerButton}
                onClick={() => setIsOpen(true)}
            >
                {buttonLabel}
            </CustomButton>

            {isOpen && (
                <>
                    <div
                        className={css.background}
                        onClick={resetState}
                    ></div>
                    <form onSubmit={handleSubmit}>
                        <SvgClose onClick={resetState} />
                        <input
                            type="file"
                            accept="image/*"
                            multiple
                            ref={fileInputRef}
                            onChange={(e) => handleFilesChange(e.target.files)}
                            style={{ display: 'none' }}
                        />

                        {/* STRIP & PREVIEW ZONE */}
                        <div className={css.contentWrapper}>
                            {/* STRIP */}
                            <div className={css.stripContainer}>
                                {canScrollLeft && (
                                    <button type="button" className={css.navArrow} onClick={() => scrollStrip('left')}>
                                        ◀
                                    </button>
                                )}
                                
                                <div className={css.strip}>
                                    {visibleIndices.map(idx => {
                                        const isAddBtn = idx === files.length;
                                        
                                        if (isAddBtn) {
                                            return (
                                                <div key="add-btn" className={css.stripItem} onClick={triggerFileInput}>
                                                    <div className={css.addBtnPlaceholder}>
                                                        <span>+</span>
                                                    </div>
                                                </div>
                                            );
                                        }

                                        const file = files[idx];
                                        return (
                                            <div 
                                                key={idx} 
                                                className={`${css.stripItem} ${currentIndex === idx ? css.selected : ''}`}
                                                onClick={() => setCurrentIndex(idx)}
                                            >
                                                <img src={URL.createObjectURL(file)} alt={`thumb-${idx}`} />
                                            </div>
                                        );
                                    })}
                                </div>

                                {canScrollRight && (
                                    <button type="button" className={css.navArrow} onClick={() => scrollStrip('right')}>
                                        ▶
                                    </button>
                                )}
                            </div>

                            {/* MAIN PREVIEW & EDITOR */}
                             {files.length > 0 ? (
                                <div className={css.carousel}>
                                    <div className={css.preview}>
                                        <img
                                            src={URL.createObjectURL(
                                                files[currentIndex]
                                            )}
                                            alt={`preview-${currentIndex}`}
                                        />
                                        
                                        <button
                                            type="button"
                                            className={css.deleteBtn}
                                            onClick={handleRemoveCurrent}
                                            aria-label="Supprimer"
                                            title="Supprimer cette image"
                                        >
                                            <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <polyline points="3 6 5 6 21 6"></polyline>
                                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                                <line x1="10" y1="11" x2="10" y2="17"></line>
                                                <line x1="14" y1="11" x2="14" y2="17"></line>
                                            </svg>
                                        </button>

                                        <div className={css.controls}>
                                            <button
                                                type="button"
                                                onClick={goPrev}
                                                aria-label="Précédent"
                                            >
                                                ◀
                                            </button>
                                            <span>
                                                {currentIndex + 1}/{files.length}
                                            </span>
                                            <button
                                                type="button"
                                                onClick={goNext}
                                                aria-label="Suivant"
                                            >
                                                ▶
                                            </button>
                                        </div>
                                    </div>

                                    <div className={css.editor}>
                                        <label>
                                            Description
                                            <textarea
                                                placeholder="Description"
                                                value={meta[currentIndex]?.description || ''}
                                                onChange={(e) =>
                                                    handleMetaChange(
                                                        'description',
                                                        e.target.value
                                                    )
                                                }
                                            />
                                        </label>
                                        <label>
                                            Tags (séparés par des virgules)
                                            <input
                                                type="text"
                                                placeholder="ex: nature, famille"
                                                value={meta[currentIndex]?.tags || ''}
                                                onChange={(e) =>
                                                    handleMetaChange('tags', e.target.value)
                                                }
                                            />
                                        </label>
                                    </div>
                                    <div className={css.footer}>
                                        <CustomButton type="submit">
                                            Envoyer {files.length > 0 ? `(${files.length})` : ''}
                                        </CustomButton>
                                    </div>
                                </div>
                            ) : (
                                <div className={css.emptyState} onClick={triggerFileInput}>
                                    <p>Cliquez sur le + pour ajouter des images</p>
                                </div>
                            )}
                        </div>
                    </form>
                </>
            )}
        </div>
    );
}
