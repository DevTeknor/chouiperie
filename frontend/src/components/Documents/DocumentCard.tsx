'use client';

import React from 'react';
import styles from '@/styles/components/documents/documentCard.module.scss';
import SvgFilePdf from '@/components/Icons/SvgFilePdf';
import SvgFileDoc from '@/components/Icons/SvgFileDoc';
import SvgFileXls from '@/components/Icons/SvgFileXls';
import SvgFilePpt from '@/components/Icons/SvgFilePpt';
import SvgFileZip from '@/components/Icons/SvgFileZip';
import SvgFileTxt from '@/components/Icons/SvgFileTxt';
import SvgImage from '@/components/Icons/SvgImage';
import SvgEye from '@/components/Icons/SvgEye';
import SvgDownload from '@/components/Icons/SvgDownload';

interface DocumentCardProps {
    id: number;
    type: 'pdf' | 'image' | 'doc' | 'xls' | 'ppt' | 'zip' | 'txt';
    title: string;
    author: string;
    date: string;
    fileUrl?: string;
}

export default function DocumentCard({ id, type, title, author, date, fileUrl }: DocumentCardProps) {
    const renderIcon = () => {
        switch (type) {
            case 'pdf': return <SvgFilePdf />;
            case 'image': return <SvgImage />;
            case 'doc': return <SvgFileDoc />;
            case 'xls': return <SvgFileXls />;
            case 'ppt': return <SvgFilePpt />;
            case 'zip': return <SvgFileZip />;
            case 'txt': return <SvgFileTxt />;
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

    const isViewable = () => {
        if (!fileUrl) return false;
        const extension = fileUrl.split('.').pop()?.toLowerCase();
        // Native + Office formats supported now via backend preview
        return [
            'pdf', 'jpg', 'jpeg', 'png', 'gif', 'webp', 'txt',
            'doc', 'docx', 'ppt', 'pptx', 'xls', 'xlsx', 'odt', 'odp', 'ods'
        ].includes(extension || '');
    };

    const handleView = () => {
        if (!fileUrl) return;
        
        const extension = fileUrl.split('.').pop()?.toLowerCase();
        const nativeFormats = ['pdf', 'jpg', 'jpeg', 'png', 'gif', 'webp', 'txt'];
        
        if (nativeFormats.includes(extension || '')) {
            // Native format: open directly
            window.open(`/${fileUrl}`, '_blank');
        } else {
            // Office format: use preview endpoint
            // We use the ID to call the preview API
            window.open(`/api/documents/${id}/preview`, '_blank');
        }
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
