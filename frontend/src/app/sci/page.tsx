'use client';

import React from 'react';
import css from '@/styles/pages/sciPage.module.scss';
import widgetStyles from '@/styles/components/documents/dashboardWidgets.module.scss';
import DocumentCard from '@/components/Documents/DocumentCard';
import { UploadWidget, SearchWidget } from '@/components/Documents/DashboardWidgets';

// Mock Data
const documents = [
    {
        id: 1,
        type: 'pdf' as const,
        title: 'Plan_Castelet_1854.pdf',
        author: 'Gaël Admin',
        date: '12 Janvier 2026'
    },
    {
        id: 2,
        type: 'image' as const,
        title: 'Facade_Sud_Restauration.png',
        author: 'Thomas Pesquet',
        date: '04 Janvier 2026'
    },
    {
        id: 3,
        type: 'doc' as const,
        title: 'Inventaire_Mobilier_XVIII.docx',
        author: 'Marie Curie',
        date: '28 Décembre 2025'
    }
];

export default function SciPage() {
    return (
        <main className={css.sciPage}>
            <div className={css.container}>
                {/* Header Section */}
                <header className={css.header}>
                    <div className={css.logoIdentity}>
                        <div className={css.logoCircle}>
                            <span>V</span>
                        </div>
                    </div>
                    <div className={css.pageTitle}>ARCHIVES & DOCUMENTS</div>
                    <p className={css.description}>
                        Consultez, partagez et téléchargez vos archives et vos documents.
                    </p>
                </header>

                {/* Dashboard Widgets */}
                {/* Dashboard Widgets */}
                <WidgetsSection />

                {/* Documents Grid */}
                <section className={css.documentsGrid}>
                    {documents.map(doc => (
                        <DocumentCard 
                            key={doc.id}
                            type={doc.type}
                            title={doc.title}
                            author={doc.author}
                            date={doc.date}
                        />
                    ))}
                </section>
            </div>
        </main>
    );
}


function WidgetsSection() {
    return (
        <div className={widgetStyles.widgetsContainer}>
            <UploadWidget />
            <SearchWidget />
        </div>
    )
}
