'use client';

import React from 'react';
import styles from '@/styles/components/documents/dashboardWidgets.module.scss';
import SvgUpload from '@/components/Icons/SvgUpload';
import SvgSearch from '@/components/Icons/SvgSearch';

interface UploadWidgetProps {
    onUpload: (file: File) => void;
}

export function UploadWidget({ onUpload }: UploadWidgetProps) {
    const fileInputRef = React.useRef<HTMLInputElement>(null);
    const [isDragging, setIsDragging] = React.useState(false);

    const handleClick = () => {
        fileInputRef.current?.click();
    };

    const processFiles = (files: FileList | null) => {
        if (files && files.length > 0) {
            onUpload(files[0]);
        }
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        processFiles(event.target.files);
        // Reset input so same file can be selected again
        event.target.value = '';
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        const files = e.dataTransfer.files;
        processFiles(files);
    };

    return (
        <div 
            className={styles.uploadWidget} 
            onClick={handleClick}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            style={isDragging ? { borderColor: '#E67E51', backgroundColor: 'rgba(230, 126, 81, 0.1)' } : undefined}
        >
            <input 
                type="file" 
                ref={fileInputRef} 
                style={{ display: 'none' }} 
                onChange={handleFileChange}
                accept=".pdf,.jpg,.jpeg,.png,.docx"
            />
            <div className={styles.iconCircle}>
                <SvgUpload />
            </div>
            <h3>Déposer un nouveau document</h3>
            <p>Glissez-déposez vos fichiers ici ou cliquez pour parcourir vos dossiers</p>
            <span className={styles.formats}>PDF, JPG, PNG, DOCX (MAX 50MO)</span>
        </div>
    );
}

interface SearchWidgetProps {
    onSearch: (term: string) => void;
    totalFiles: number;
}

export function SearchWidget({ onSearch, totalFiles }: SearchWidgetProps) {
    return (
        <div className={styles.searchWidget}>
            <h3>RECHERCHE RAPIDE</h3>
            <div className={styles.searchBox}>
                <SvgSearch />
                <input 
                    type="text" 
                    placeholder="Nom, auteur, date..." 
                    onChange={(e) => onSearch(e.target.value)}
                />
            </div>
            <div className={styles.stats}>
                <div className={styles.statItem}>
                    <span className={styles.number}>{totalFiles}</span>
                    <span className={styles.label}>Files Totaux</span>
                </div>
                <div className={styles.statItem}>
                    <span className={styles.number}>1.2 GB</span>
                    <span className={styles.label}>Espace Utilisé</span>
                </div>
            </div>
        </div>
    );
}
