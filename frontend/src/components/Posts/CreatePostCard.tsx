'use client';

import React, { useState, useRef } from 'react';
import css from '@/styles/components/posts/createPostCard.module.scss';
import SvgPencil from '../Icons/SvgPencil';
import SvgImage from '../Icons/SvgImage';
import SvgCalendar from '../Icons/SvgCalendar';
import SvgPoll from '../Icons/SvgPoll';
import { postApi } from '@/api/post.api';
import { apiUrl } from '@/lib/api';
import { fetchWithAuth } from '@/lib/apiClient';

export default function CreatePostCard() {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [files, setFiles] = useState<File[]>([]);
    const [isUploading, setIsUploading] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFilesChange = (fileList: FileList | null) => {
        if (!fileList) return;
        setFiles(prev => [...prev, ...Array.from(fileList)]);
    };

    const removeFile = (index: number) => {
        setFiles(prev => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = async () => {
        setErrorMsg(''); // Reset error
        if (!title.trim() || !content.trim()) {
            setErrorMsg('Le titre ET le contenu sont requis.');
            return;
        }

        setIsUploading(true);
        try {
            let imageIds: number[] = [];

            if (files.length > 0) {
                const form = new FormData();
                files.forEach(f => form.append('images', f));
                const meta = files.map(() => ({ description: '', tags: [] }));
                form.append('meta', JSON.stringify(meta));

                const res = await fetchWithAuth(apiUrl('/api/images/upload'), {
                    method: 'POST',
                    body: form,
                });

                if (!res.ok) throw new Error('Failed to upload images');
                const data = await res.json();
                imageIds = data.items.map((item: any) => item.image_id);
            }

            await postApi.createPost(title, content, imageIds);
            
            // Reset form
            setTitle('');
            setContent('');
            setFiles([]);
            // Reload page or refresh list (simple reload for now as RecentPosts isn't hoisting state yet)
            window.location.reload();

        } catch (err) {
            console.error(err);
            alert('Erreur lors de la publication');
        } finally {
            setIsUploading(false);
        }
    };
    return (
        <div className={css.container}>
            {/* Header: Avatar + Title */}
            <div className={css.header}>
                <div className={css.avatar}>
                    <SvgPencil />
                </div>
                <input 
                    type="text" 
                    placeholder="Titre de votre sujet"
                    className={css.titleInput}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
            </div>

            {/* Body: Content Textarea */}
            <div className={css.body}>
                <textarea 
                    placeholder="Une annonce ou une question pour le Domaine ?"
                    rows={3}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    maxLength={280} // Helper for counter
                />
            </div>

            {/* File Previews */}
            {files.length > 0 && (
                <div className={css.previewStrip}>
                    {files.map((file, i) => (
                        <div key={i} className={css.previewItem}>
                            <img src={URL.createObjectURL(file)} alt="preview" />
                            <span className={css.removeBtn} onClick={() => removeFile(i)}>×</span>
                        </div>
                    ))}
                </div>
            )}

            {/* Footer: Tools + Actions */}
            <div className={css.footer}>
                <div className={css.tools}>
                    <button type="button" className={css.toolBtn} aria-label="Ajouter une image" data-tooltip="Images / Vidéos" onClick={() => fileInputRef.current?.click()}>
                        <SvgImage />
                    </button>
                    <input 
                        type="file" 
                        hidden 
                        ref={fileInputRef} 
                        multiple 
                        accept="image/*"
                        onChange={e => handleFilesChange(e.target.files)}
                    />
                    <button type="button" className={css.toolBtn} aria-label="Ajouter un événement" data-tooltip="Événement">
                        <SvgCalendar />
                    </button>
                    
                    <button type="button" className={css.toolBtn} aria-label="Ajouter un sondage" data-tooltip="Sondage">
                        <SvgPoll />
                    </button>
                </div>

                <div className={css.actions}>
                    {errorMsg && <span className={css.error}>{errorMsg}</span>}
                    <span className={css.counter}>{content.length} / 280</span>
                    <button className={css.publishBtn} onClick={handleSubmit} disabled={isUploading}>
                        {isUploading ? 'ENVOI...' : 'PUBLIER'}
                    </button>
                </div>
            </div>
        </div>
    );
}
