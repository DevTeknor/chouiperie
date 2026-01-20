import { apiClient } from './client';
import { ImageEntity } from '@shared-types/shared';

export interface ImageWithTags extends ImageEntity {
    tags: string[];
}

export const imageApi = {
    getRecentImages: async (
        limit = 12,
        offset = 0,
        filters: { search?: string; year?: number; month?: number } = {}
    ): Promise<ImageWithTags[]> => {
        const params = new URLSearchParams();
        params.append('limit', limit.toString());
        params.append('offset', offset.toString()); // API expects offset, not page?
        // imageController.ts line 61: parseInt(req.query.offset || '0')
        // So yes, offset.
        
        if (filters.search) params.append('search', filters.search);
        if (filters.year) params.append('year', filters.year.toString());
        if (filters.month) params.append('month', filters.month.toString());

        return apiClient<ImageWithTags[]>(`/api/images/recent?${params.toString()}`);
    },

    uploadImages: async (formData: FormData): Promise<any> => {
        // apiClient wrapper handles JSON by default but we need FormData here.
        // We need to bypass or adjust apiClient for FormData.
        
        // Let's overload or check apiClient options.
        // apiClient sets Content-Type to application/json.
        // For FormData, we should let browser set Content-Type (multipart/form-data boundary).
        
        // I need to update client.ts to handle FormData ? 
        // Or just use fetch wrappers here.
        // I'll update client.ts to check body type?
        // Or just do it manually here for now to avoid breaking other things.
        
        // Actually, let's create a specialized call or update client.
        // If body is FormData, don't set Content-Type.
    },
    toggleReaction: async (imageId: number, reaction: string): Promise<void> => {
        return apiClient(`/api/images/${imageId}/react`, {
            method: 'POST',
            json: { reaction },
        });
    }
};
