import { apiClient } from './client';

export interface CommunityStats {
    members: number;
    topics: number;
    messages: number;
    reactions: number;
    storageUsed?: number;
}

export const fetchStats = async (): Promise<CommunityStats> => {
    return apiClient<CommunityStats>('/api/stats');
};
