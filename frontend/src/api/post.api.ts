import { apiClient } from './client';
import { Post } from '@shared-types/shared';

export interface PostWithUser extends Post {
    firstname: string;
    lastname?: string;
    images?: Array<{
        image_id: number;
        image_url: string;
        title?: string;
        description?: string;
        tags?: string;
    }>;
}

export const postApi = {
    getAllPosts: async (limit: number = 10, offset: number = 0): Promise<PostWithUser[]> => {
        const params = new URLSearchParams({ limit: limit.toString(), offset: offset.toString() });
        return apiClient<PostWithUser[]>(`/api/posts/all?${params}`);
    },

    getRecentPosts: async (): Promise<PostWithUser[]> => {
        return apiClient<PostWithUser[]>('/api/posts/recent');
    },

    getPostById: async (postId: number): Promise<PostWithUser> => {
        return apiClient<PostWithUser>(`/api/posts/${postId}`);
    },

    createPost: async (title: string | null, content: string, imageIds: number[] = [], parentId: number | null = null): Promise<{ message: string; postId: number }> => {
        return apiClient<{ message: string; postId: number }>('/api/posts/create', {
            method: 'POST',
            json: { title, content, imageIds, parentId },
        });
    },

    getReplies: async (postId: number): Promise<PostWithUser[]> => {
        return apiClient<PostWithUser[]>(`/api/posts/${postId}/replies`);
    },

    toggleLike: async (postId: number): Promise<{ isLiked: boolean }> => {
        return apiClient<{ isLiked: boolean }>(`/api/posts/${postId}/like`, {
            method: 'POST',
        });
    },

    toggleReaction: async (postId: number, reaction: string): Promise<{ reaction: string | null }> => {
        return apiClient<{ reaction: string | null }>(`/api/posts/${postId}/react`, {
            method: 'POST',
            json: { reaction },
        });
    },

    updatePost: async (postId: number, title: string, content: string): Promise<{ message: string }> => {
        return apiClient<{ message: string }>(`/api/posts/${postId}`, {
            method: 'PUT',
            json: { title, content },
        });
    },

    deletePost: async (postId: number): Promise<{ message: string }> => {
        return apiClient<{ message: string }>(`/api/posts/${postId}`, {
            method: 'DELETE',
        });
    },
};
