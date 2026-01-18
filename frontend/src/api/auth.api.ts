import { apiClient } from './client';
// We don't have Shared Types setup for the Login Request/Response yet maybe?
// Let's assume we can import User from shared types.
import { User } from '@shared-types/shared';

export interface LoginResponse {
    message: string;
    // Cookies are set automatically by backend, no token returned in body if using cookies only?
    // Wait, authService returns tokens, controller sets cookies and returns message "Connexion réussie".
    // So frontend doesn't receive tokens in body.
}

export const authApi = {
    login: async (email: string, password: string): Promise<LoginResponse> => {
        return apiClient<LoginResponse>('/api/auth/login', {
            method: 'POST',
            json: { email, password },
        });
    },

    logout: async (): Promise<{ message: string }> => {
        return apiClient<{ message: string }>('/api/auth/logout', {
            method: 'POST',
        });
    },

    getMe: async (): Promise<User> => {
        // Assuming /users/me endpoint exists and returns User
        return apiClient<User>('/api/users/me'); // Check endpoint in routes
    }
};
