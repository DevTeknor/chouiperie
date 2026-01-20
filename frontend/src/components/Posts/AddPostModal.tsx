'use client';

import { FormEvent, useRef, useState } from 'react';
import CustomButton from '@/components/Buttons/CustomButton';
import css from '@/styles/components/posts/addPostModal.module.scss';
import SvgClose from '@/components/Icons/SvgClose';
import { postApi } from '@/api/post.api';
import { apiUrl } from '@/lib/api';
import { fetchWithAuth } from '@/lib/apiClient';

interface Props {
    onPostCreated?: () => void;
}

interface UploadedItem {
    image_id: number;
    description?: string;
}

export default function AddPostModal({ onPostCreated }: Props) {
    const [isOpen, setIsOpen] = useState(false);
    
    // Post Data
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    
    // Image Data
    const [files, setFiles] = useState<File[]>([]);
    const [isUploading, setIsUploading] = useState(false);
    
    const fileInputRef = useRef<HTMLInputElement>(null);

    const resetState = () => {
        setIsOpen(false);
        setTitle('');
        setContent('');
        setFiles([]);
        setIsUploading(false);
    };

    const handleFilesChange = (fileList: FileList | null) => {
        if (!fileList) return;
        setFiles(prev => [...prev, ...Array.from(fileList)]);
    };

    const removeFile = (index: number) => {
        setFiles(prev => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!title.trim() || !content.trim()) return;

        setIsUploading(true);
        try {
            let imageIds: number[] = [];

            // 1. Upload Images if any
            if (files.length > 0) {
                const form = new FormData();
                files.forEach(f => form.append('images', f));
                // Provide minimal meta for each
                const meta = files.map(() => ({ description: '', tags: [] }));
                form.append('meta', JSON.stringify(meta));

                const res = await fetchWithAuth(apiUrl('/api/images/upload'), {
                    method: 'POST',
                    body: form,
                });

                if (!res.ok) throw new Error('Failed to upload images');
                const data = await res.json();
                imageIds = data.items.map((item: any) => Number(item.imageId));
            }

            // 2. Create Post
            await postApi.createPost(title, content, imageIds);

            // 3. Success
            if (onPostCreated) onPostCreated();
            resetState();
        } catch (err) {
            console.error(err);
            alert('Erreur lors de la création du post');
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <div className={css.addPostModal}>
            <CustomButton 
                onClick={() => setIsOpen(true)}
                background="bg-dark-red"
                textColor="txt-white"
            >
                Ajouter un post
            </CustomButton>

            {isOpen && (
                <>
                    <div className={css.overlay} onClick={resetState}></div>
                    <div className={css.modal}>
                        <div className={css.header}>
                            <h3>Nouveau Post</h3>
                            <button className={css.closeBtn} onClick={resetState}>
                                <SvgClose />
                            </button>
                        </div>
                        
                        <form onSubmit={handleSubmit}>
                            <div className={css.field}>
                                <label>Titre</label>
                                <input 
                                    type="text" 
                                    value={title} 
                                    onChange={e => setTitle(e.target.value)}
                                    placeholder="Un titre accrocheur..."
                                    required
                                />
                            </div>

                            <div className={css.field}>
                                <label>Contenu</label>
                                <textarea 
                                    value={content} 
                                    onChange={e => setContent(e.target.value)}
                                    placeholder="Quoi de neuf ?"
                                    required
                                    rows={5}
                                />
                            </div>

                            <div className={css.imageSection}>
                                <button 
                                    type="button" 
                                    className={css.addImageBtn}
                                    onClick={() => fileInputRef.current?.click()}
                                >
                                    📷 {files.length === 0 ? 'Ajouter des photos' : 'Ajouter d\'autres photos'}
                                </button>
                                <input 
                                    type="file" 
                                    hidden 
                                    ref={fileInputRef} 
                                    multiple 
                                    accept="image/*"
                                    onChange={e => handleFilesChange(e.target.files)}
                                />

                                {files.length > 0 && (
                                    <div className={css.previewStrip}>
                                        {files.map((file, i) => (
                                            <div key={i} className={css.thumb}>
                                                <img src={URL.createObjectURL(file)} alt="" />
                                                <span onClick={() => removeFile(i)}>×</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <div className={css.actions}>
                                <CustomButton 
                                    type="submit" 
                                    disabled={isUploading}
                                >
                                    {isUploading ? 'Publication...' : 'Publier'}
                                </CustomButton>
                            </div>
                        </form>
                    </div>
                </>
            )}
        </div>
    );
}
