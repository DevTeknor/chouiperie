'use client';

import React from 'react';
import styles from '@/styles/components/documents/documentCard.module.scss';
import SvgFilePdf from '@/components/Icons/SvgFilePdf';
import SvgFileDoc from '@/components/Icons/SvgFileDoc';
import SvgImage from '@/components/Icons/SvgImage';
import SvgEye from '@/components/Icons/SvgEye';
import SvgDownload from '@/components/Icons/SvgDownload';

interface DocumentCardProps {
    type: 'pdf' | 'image' | 'doc';
    title: string;
    author: string;
    date: string;
    fileUrl?: string;
}

export default function DocumentCard({ type, title, author, date, fileUrl }: DocumentCardProps) {
    const renderIcon = () => {
        switch (type) {
            case 'pdf': return <SvgFilePdf />;
            case 'image': return <SvgImage />;
            case 'doc': return <SvgFileDoc />;
            default: return <SvgFileDoc />;
        }
    };

    const handleDownload = () => {
        if (!fileUrl) return;
        // Create a temporary link to force download
        const link = document.createElement('a');
        link.href = `/${fileUrl}`;
        link.download = title || 'document';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleView = () => {
        if (!fileUrl) return;
        window.open(`/${fileUrl}`, '_blank');
    };

    const isViewable = () => {
        if (!fileUrl) return false;
        const extension = fileUrl.split('.').pop()?.toLowerCase();
        return ['pdf', 'jpg', 'jpeg', 'png', 'gif', 'webp', 'txt'].includes(extension || '');
    };

    return (
        <article className={styles.documentCard}>
            <div className={styles.header}>
                <div className={`${styles.typeIcon} ${styles[type]}`}>
                    {renderIcon()}
                </div>
                <div className={styles.actions}>
                    {isViewable() && (
                        <button 
                            aria-label="Voir" 
                            title="Voir" 
                            onClick={handleView}
                            disabled={!fileUrl}
                        >
                            <SvgEye />
                        </button>
                    )}
                    <button 
                        aria-label="Télécharger" 
                        title="Télécharger" 
                        onClick={handleDownload}
                        disabled={!fileUrl}
                    >
                        <SvgDownload />
                    </button>
                </div>
            </div>
            
            <h3 className={styles.title}>{title}</h3>
            
            <div className={styles.divider}></div>
            
            <div className={styles.footer}>
                <span className={styles.label}>PUBLIÉ PAR</span>
                <span className={`${styles.value} ${styles.author}`}>{author}</span>
                
                <span className={styles.label}>DATE</span>
                <span className={`${styles.value} ${styles.date}`}>{date}</span>
            </div>
        </article>
    );
}
