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
};
