import { apiClient } from '@/api/client';

export interface Document {
    document_id: number;
    title: string;
    type: string;
    file_url: string;
    uploaded_at: string;
    user_id: number;
    firstname?: string;
    lastname?: string;
    size: number;
}

export const fetchDocuments = async (): Promise<Document[]> => {
    try {
        const response = await apiClient<Document[]>('/api/documents');
        return response;
    } catch (error) {
        console.error('Error fetching documents:', error);
        throw error;
    }
};

export const uploadDocument = async (file: File): Promise<Document> => {
    const formData = new FormData();
    formData.append('file', file);

    try {
        const response = await apiClient<Document>('/api/documents', {
            method: 'POST',
            body: formData, // passing FormData automatically handles Content-Type
        });
        return response;
    } catch (error) {
        console.error('Error uploading document:', error);
        throw error;
    }
};
