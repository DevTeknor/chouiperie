'use client';

import React from 'react';
import css from '@/styles/pages/sciPage.module.scss';
import widgetStyles from '@/styles/components/documents/dashboardWidgets.module.scss';
import DocumentCard from '@/components/Documents/DocumentCard';
import { UploadWidget, SearchWidget } from '@/components/Documents/DashboardWidgets';

export default function SciPage() {
    const [documents, setDocuments] = React.useState<any[]>([]);
    const [searchTerm, setSearchTerm] = React.useState('');

    React.useEffect(() => {
        const loadDocs = async () => {
            try {
                const { fetchDocuments } = await import('@/api/document.api');
                const docs = await fetchDocuments();
                setDocuments(docs);
            } catch (err) {
                console.error(err);
            }
        };
        loadDocs();
    }, []);

    const getType = (docType: string): 'pdf' | 'image' | 'doc' => {
        const lower = docType.toLowerCase();
        if (lower === 'pdf') return 'pdf';
        if (['jpg', 'jpeg', 'png', 'image'].includes(lower)) return 'image';
        return 'doc'; 
    };

    const filteredDocuments = documents.filter(doc => {
        const term = searchTerm.toLowerCase();
        return (
            doc.title.toLowerCase().includes(term) ||
            (doc.firstname && doc.firstname.toLowerCase().includes(term)) ||
            (doc.lastname && doc.lastname.toLowerCase().includes(term)) ||
            doc.type.toLowerCase().includes(term)
        );
    });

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
                <WidgetsSection 
                    onSearch={setSearchTerm} 
                    totalFiles={documents.length} 
                    onUpload={async (file) => {
                        try {
                            const { uploadDocument } = await import('@/api/document.api');
                            const newDoc = await uploadDocument(file);
                            setDocuments(prev => [newDoc, ...prev]);
                        } catch (error) {
                            console.error(error);
                            alert("Erreur lors de l'upload");
                        }
                    }}
                />

                {/* Documents Grid */}
                <section className={css.documentsGrid}>
                    {filteredDocuments.map(doc => (
                        <DocumentCard 
                            key={doc.document_id}
                            id={doc.document_id}
                            type={getType(doc.type)}
                            title={doc.title}
                            author={`${doc.firstname || ''} ${doc.lastname || ''}`}
                            date={new Date(doc.uploaded_at).toLocaleDateString('fr-FR')}
                            fileUrl={doc.file_url}
                        />
                    ))}
                    {filteredDocuments.length === 0 && (
                        <div style={{gridColumn: '1/-1', textAlign: 'center', color: '#888', padding: '2rem'}}>
                            Aucun document trouvé pour "{searchTerm}"
                        </div>
                    )}
                </section>
            </div>
        </main>
    );
}



interface WidgetsSectionProps {
    onSearch: (t: string) => void;
    totalFiles: number;
    onUpload: (file: File) => void;
}

function WidgetsSection({ onSearch, totalFiles, onUpload }: WidgetsSectionProps) {
    return (
        <div className={widgetStyles.widgetsContainer}>
            <UploadWidget onUpload={onUpload} />
            <SearchWidget onSearch={onSearch} totalFiles={totalFiles} />
        </div>
    )
}
