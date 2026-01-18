import { apiClient } from './client';
import { AgReport } from '@shared-types/shared';

export interface AgReportWithUser extends AgReport {
    firstname: string;
    lastname?: string;
}

export const agApi = {
    getAllAg: async (): Promise<AgReportWithUser[]> => {
        return apiClient<AgReportWithUser[]>('/api/ag/all');
    },

    getAgById: async (agId: number): Promise<AgReportWithUser> => {
        return apiClient<AgReportWithUser>(`/api/ag/${agId}`);
    },

    // Upload requires FormData handling we added to client
    uploadAg: async (formData: FormData): Promise<{ message: string; reportId: number; fileUrl: string }> => {
        return apiClient<{ message: string; reportId: number; fileUrl: string }>('/api/ag/upload', {
            method: 'POST',
            body: formData,
        });
    },

    deleteAg: async (agId: number): Promise<{ message: string }> => {
        return apiClient<{ message: string }>(`/api/ag/${agId}`, {
            method: 'DELETE',
        });
    },
};
