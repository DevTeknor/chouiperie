'use client';

import { FormEvent, useState } from 'react';
import React from 'react';
import CustomButton from '@/components/Buttons/CustomButton';
import css from '@/styles/components/images/addImagesModal.module.scss';
import SvgClose from '@/components/Svg/SvgClose';
import { apiUrl } from '@/lib/api';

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

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        if (!files.length) return;

        // S'assurer que meta a une entrée par fichier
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

        const res = await fetch(apiUrl('/api/images/upload'), {
            method: 'POST',
            credentials: 'include',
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

        setIsOpen(false);
        setFiles([]);
        setMeta([]);
        setCurrentIndex(0);
        alert('Images ajoutées avec succès !');
        if (redirectOnSuccess && typeof window !== 'undefined') {
            window.location.href = '/gallery';
        }
    }

    const handleFilesChange = (fileList: FileList | null) => {
        const newFiles = fileList ? Array.from(fileList) : [];
        setFiles(newFiles);
        setMeta(
            newFiles.map(() => ({
                description: '',
                tags: '',
            }))
        );
        setCurrentIndex(0);
    };

    const handleMetaChange = (
        field: 'description' | 'tags',
        value: string
    ) => {
        setMeta((prev) => {
            const next = [...prev];
            next[currentIndex] = {
                ...next[currentIndex],
                [field]: value,
            };
            return next;
        });
    };

    const goPrev = () => {
        setCurrentIndex((i) => (i === 0 ? files.length - 1 : i - 1));
    };

    const goNext = () => {
        setCurrentIndex((i) => (i + 1) % files.length);
    };

    const handleRemoveCurrent = () => {
        setFiles((prev) => prev.filter((_, i) => i !== currentIndex));
        setMeta((prev) => prev.filter((_, i) => i !== currentIndex));
        
        // Adjust index: if we deleted the last item, show the new last item
        if (currentIndex >= files.length - 1) {
            setCurrentIndex(Math.max(0, files.length - 2));
        }
        // If we deleted an item in the middle, currentIndex stays same (showing the next one which slid into place)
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
                        onClick={() => setIsOpen(false)}
                    ></div>
                    <form onSubmit={handleSubmit}>
                        <SvgClose onClick={() => setIsOpen(false)} />
                        <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={(e) => handleFilesChange(e.target.files)}
                            className={css.fileInput}
                        />

                        {files.length > 0 && (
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
                                <CustomButton
                                    type="submit"
                                >
                                    Envoyer
                                </CustomButton>
                            </div>
                        )}
                    </form>
                </>
            )}
        </div>
    );
}
