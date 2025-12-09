'use client';

import { FormEvent, useState } from 'react';
import CustomButton from '@/components/Buttons/CustomButton';
import css from '@/styles/components/images/addImagesModal.module.scss';
import SvgClose from '@/components/Svg/SvgClose';
import { apiUrl } from '@/lib/api';

export default function AddImagesModal() {
    const [isOpen, setIsOpen] = useState(false);
    const [files, setFiles] = useState<File[]>([]);
    const [description, setDesc] = useState('');

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        if (!files.length) return;

        const form = new FormData();
        files.forEach((f) => form.append('images', f));
        form.append('description', description);

        const res = await fetch(apiUrl('/api/images/upload'), {
            method: 'POST',
            credentials: 'include',
            body: form,
        });
        if (!res.ok) {
            alert('Erreur lors de l’envoi de l’image');
            return;
        }

        setIsOpen(false);
        setFiles([]);
        setDesc('');
        alert('Image ajoutée avec succès !');
        if (typeof window !== 'undefined') {
            window.location.href = '/gallery';
        }
    }

    return (
        <div className={css.addImagesModal}>
            <CustomButton
                textColor="txt-dark-white"
                background="bg-dark-red"
                onClick={() => setIsOpen(true)}
            >
                Publier une image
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
                            onChange={(e) =>
                                setFiles(
                                    e.target.files
                                        ? Array.from(e.target.files)
                                        : []
                                )
                            }
                        />
                        <textarea
                            placeholder="Description"
                            value={description}
                            onChange={(e) => setDesc(e.target.value)}
                        />
                        <CustomButton
                            textColor="txt-dark-red"
                            background="bg-dark-white"
                            type="submit"
                        >
                            Envoyer
                        </CustomButton>
                    </form>
                </>
            )}
        </div>
    );
}
