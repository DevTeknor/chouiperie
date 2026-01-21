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

import CustomSelect from '@/components/Form/CustomSelect';

interface SearchWidgetProps {
    onSearch: (term: string) => void;
    totalFiles: number;
    usedSpace?: string;
    selectedYear: string;
    onYearChange: (year: string) => void;
}

export function SearchWidget({ onSearch, totalFiles, usedSpace = '0 B', selectedYear, onYearChange }: SearchWidgetProps) {
    // Generate year options
    const yearOptions = [
        { value: '', label: 'Toutes' },
        ...Array.from({ length: 6 }).map((_, idx) => {
            const y = new Date().getFullYear() - idx;
            return { value: y, label: String(y) };
        })
    ];

    return (
        <div className={styles.searchWidget}>
            <div className={styles.searchHeader}>
                <h3>RECHERCHE RAPIDE</h3>
                
            </div>
            
            <div className={styles.filtersRow}>
                <div className={styles.searchBox}>
                    <SvgSearch />
                    <input 
                        type="text" 
                        placeholder="Nom, auteur..." 
                        onChange={(e) => onSearch(e.target.value)}
                    />
                </div>
                <div className={styles.yearSelect}>
                    <label>ANNÉE</label>
                    <CustomSelect 
                        value={selectedYear}
                        options={yearOptions}
                        onChange={onYearChange}
                        placeholder="Année"
                    />
                </div>
            </div>

            <div className={styles.stats}>
                <div className={styles.statItem}>
                    <span className={styles.number}>{totalFiles}</span>
                    <span className={styles.label}>Fichiers totaux</span>
                </div>
                <div className={styles.statItem}>
                    <span className={styles.number}>{usedSpace}</span>
                    <span className={styles.label}>Espace Utilisé</span>
                </div>
            </div>
        </div>
    );
}
