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
import SvgTrash from '@/components/Icons/SvgTrash';
import SvgDownload from '@/components/Icons/SvgDownload';

interface DocumentCardProps {
    id: number;
    type: 'pdf' | 'image' | 'doc' | 'xls' | 'ppt' | 'zip' | 'txt';
    title: string;
    author: string;
    date: string;
    fileUrl?: string;
    isOwner?: boolean;
    onDelete?: () => void;
}

export default function DocumentCard({ id, type, title, author, date, fileUrl, isOwner, onDelete }: DocumentCardProps) {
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
            window.open(`/${fileUrl}`, '_blank');
        } else {
            window.open(`/api/documents/${id}/preview`, '_blank');
        }
    };

    const handleDelete = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (confirm('Êtes-vous sûr de vouloir supprimer ce document ?')) {
            onDelete?.();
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
                    {isOwner && onDelete && (
                        <button 
                            aria-label="Supprimer" 
                            title="Supprimer" 
                            onClick={handleDelete}
                            className={styles.deleteBtn}
                        >
                            <SvgTrash />
                        </button>
                    )}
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
