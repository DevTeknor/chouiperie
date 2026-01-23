'use client';

import React from 'react';
import css from '@/styles/pages/documentsPage.module.scss';
import widgetStyles from '@/styles/components/documents/dashboardWidgets.module.scss';
import DocumentCard from '@/components/Documents/DocumentCard';
import { UploadWidget, SearchWidget } from '@/components/Documents/DashboardWidgets';

import { useAuth } from '@/context/AuthContext';

export default function DocumentsPage() {
    const { user } = useAuth();
    const [documents, setDocuments] = React.useState<any[]>([]);
    const [searchTerm, setSearchTerm] = React.useState('');
    const [selectedYear, setSelectedYear] = React.useState('');
    const [stats, setStats] = React.useState<any>(null);

    const formatBytes = (bytes?: number) => {
        if (!bytes) return '0 B';
        const k = 1024;
        const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    React.useEffect(() => {
        const loadDocs = async () => {
             try {
                const { fetchDocuments } = await import('@/api/document.api');
                const { fetchStats } = await import('@/api/stats.api');
                const docs = await fetchDocuments();
                const statsData = await fetchStats();
                setDocuments(docs);
                setStats(statsData);
            } catch (err) {
                console.error(err);
            }
        };
        loadDocs();
    }, []);

    const handleDelete = async (docId: number) => {
        try {
            const { deleteDocument } = await import('@/api/document.api');
            await deleteDocument(docId);
            setDocuments(prev => prev.filter(d => d.document_id !== docId));
            
            // Refresh stats to update storage used
            const { fetchStats } = await import('@/api/stats.api');
            const statsData = await fetchStats();
            setStats(statsData);
        } catch (error) {
            console.error(error);
            alert("Erreur lors de la suppression");
        }
    };

    const getType = (docType: string): 'pdf' | 'image' | 'doc' | 'xls' | 'ppt' | 'zip' | 'txt' => {
        const lower = docType.toLowerCase();
        if (lower === 'pdf') return 'pdf';
        if (['jpg', 'jpeg', 'png', 'image'].includes(lower)) return 'image';
        if (['xls', 'xlsx'].includes(lower)) return 'xls';
        if (['ppt', 'pptx'].includes(lower)) return 'ppt';
        if (['zip', 'rar', '7z'].includes(lower)) return 'zip';
        if (['txt', 'log'].includes(lower)) return 'txt';
        return 'doc'; 
    };

    const filteredDocuments = documents.filter(doc => {
        const term = searchTerm.toLowerCase();
        const matchesTerm = (
            doc.title.toLowerCase().includes(term) ||
            (doc.firstname && doc.firstname.toLowerCase().includes(term)) ||
            (doc.lastname && doc.lastname.toLowerCase().includes(term)) ||
            doc.type.toLowerCase().includes(term)
        );

        const docYear = new Date(doc.uploaded_at).getFullYear().toString();
        const matchesYear = selectedYear === '' || docYear === selectedYear;

        return matchesTerm && matchesYear;
    });

    const totalFilteredSize = filteredDocuments.reduce((acc, doc) => acc + (doc.size || 0), 0);

    return (
        <main className={css.documentsPage}>
            <div className={css.container}>
                {/* Header Section */}
                <header className={css.header}>
                    <div className={css.logoIdentity}>
                        <div className={css.logoCircle}>
                            <span>C</span>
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
                    totalFiles={filteredDocuments.length} 
                    usedSpace={formatBytes(totalFilteredSize)}
                    selectedYear={selectedYear}
                    onYearChange={setSelectedYear}
                    onUpload={async (file) => {
                        try {
                            const { uploadDocument } = await import('@/api/document.api');
                            const newDoc = await uploadDocument(file);
                            setDocuments(prev => [newDoc, ...prev]);
                            
                            // Refresh stats
                            const { fetchStats } = await import('@/api/stats.api');
                            const statsData = await fetchStats();
                            setStats(statsData);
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
                            isOwner={user?.userId === doc.user_id || user?.role === 'admin'}
                            onDelete={() => handleDelete(doc.document_id)}
                        />
                    ))}
                    {filteredDocuments.length === 0 && (
                        <div style={{gridColumn: '1/-1', textAlign: 'center', color: '#888', padding: '2rem'}}>
                            Aucun document trouvé pour "{searchTerm}" {selectedYear && `en ${selectedYear}`}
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
    usedSpace: string;
    selectedYear: string;
    onYearChange: (y: string) => void;
    onUpload: (file: File) => void;
}

function WidgetsSection({ onSearch, totalFiles, usedSpace, selectedYear, onYearChange, onUpload }: WidgetsSectionProps) {
    return (
        <div className={widgetStyles.widgetsContainer}>
            <UploadWidget onUpload={onUpload} />
            <SearchWidget 
                onSearch={onSearch} 
                totalFiles={totalFiles} 
                usedSpace={usedSpace}
                selectedYear={selectedYear}
                onYearChange={onYearChange}
            />
        </div>
    )
}
