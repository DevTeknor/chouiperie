'use client';

import React from 'react';
import styles from '@/styles/components/documents/dashboardWidgets.module.scss';
import SvgUpload from '@/components/Icons/SvgUpload';
import SvgSearch from '@/components/Icons/SvgSearch';

export function UploadWidget() {
    return (
        <div className={styles.uploadWidget}>
            <div className={styles.iconCircle}>
                <SvgUpload />
            </div>
            <h3>Déposer un nouveau document</h3>
            <p>Glissez-déposez vos fichiers ici ou cliquez pour parcourir vos dossiers</p>
            <span className={styles.formats}>PDF, JPG, PNG, DOCX (MAX 50MO)</span>
        </div>
    );
}

export function SearchWidget() {
    return (
        <div className={styles.searchWidget}>
            <h3>RECHERCHE RAPIDE</h3>
            <div className={styles.searchBox}>
                <SvgSearch />
                <input type="text" placeholder="Nom, auteur, date..." />
            </div>
            <div className={styles.stats}>
                <div className={styles.statItem}>
                    <span className={styles.number}>48</span>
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
