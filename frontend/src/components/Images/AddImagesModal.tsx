'use client';

import { FormEvent, useState } from 'react';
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
    const [meta, setMeta] = useState<
        { description: string; tags: string }[]
    >([]);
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
        form.append(
            'meta',
            JSON.stringify(
                normalizedMeta.map((m) => ({
                    description: m.description,
                    tags: m.tags
                        .split(',')
                        .map((t) => t.trim())
                        .filter(Boolean),
                }))
            )
        );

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

    return (
        <div className={css.addImagesModal}>
            <CustomButton
            textColor="txt-dark-white"
            background="bg-dark-red"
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
                            accept="*.png, *.jpg, *.jpeg, *.webp"
                            multiple
                            onChange={(e) => handleFilesChange(e.target.files)}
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
                                    textColor="txt-dark-red"
                                    background="bg-dark-white"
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
