import { apiClient } from './client';
import { User } from '@shared-types/shared';

export const userApi = {
    getAllUsers: async (): Promise<User[]> => {
        return apiClient<User[]>('/api/users/all');
    },

    getUserById: async (userId: number): Promise<User> => {
        return apiClient<User>(`/api/users/${userId}`);
    },

    // Add other user methods as needed (create, update, delete) matching backend routes
    updateUser: async (userId: number, data: Partial<User>): Promise<any> => {
        return apiClient(`/api/users/${userId}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    },

    uploadUserMedia: async (userId: number, file: File, type: 'avatar' | 'banner'): Promise<{ message: string; url: string }> => {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('type', type);

        return apiClient<{ message: string; url: string }>(`/api/users/${userId}/media`, {
            method: 'POST',
            body: formData,
        });
    }
};
