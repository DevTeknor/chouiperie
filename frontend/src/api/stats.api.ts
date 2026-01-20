import { apiClient } from './client';

export interface CommunityStats {
    members: number;
    topics: number;
    messages: number;
    reactions: number;
}

export const statsApi = {
    getCommunityStats: async (): Promise<CommunityStats> => {
        return apiClient<CommunityStats>('/api/stats');
    }
};
