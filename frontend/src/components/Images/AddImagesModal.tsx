'use client';

import { FormEvent, useState } from 'react';
import CustomButton from '@/components/Buttons/CustomButton';
import router from 'next/router';
import css from '@/styles/components/images/addImagesModal.module.scss';
import SvgClose from '@/components/Svg/SvgClose';

export default function AddImagesModal() {
    const [isOpen, setIsOpen] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const [description, setDesc] = useState('');

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        if (!file) return;

        const form = new FormData();
        form.append('image', file);
        form.append('description', description);

        await fetch('http://192.168.1.30:5000/api/images/upload', {
            method: 'POST',
            credentials: 'include',
            body: form,
        });

        setIsOpen(false);
        setFile(null);
        setDesc('');
        alert('Image ajoutée avec succès !');
        router.push('/gallery');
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
                            onChange={(e) =>
                                setFile(e.target.files?.[0] || null)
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
