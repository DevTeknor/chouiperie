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

    return (
        <article className={styles.documentCard}>
            <div className={styles.header}>
                <div className={`${styles.typeIcon} ${styles[type]}`}>
                    {renderIcon()}
                </div>
                <div className={styles.actions}>
                    <button aria-label="Voir" title="Voir">
                        <SvgEye />
                    </button>
                    <button aria-label="Télécharger" title="Télécharger">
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
