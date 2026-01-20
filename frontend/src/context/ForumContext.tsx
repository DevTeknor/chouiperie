'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { statsApi, CommunityStats } from '@/api/stats.api';

interface ForumContextType {
    stats: CommunityStats | null;
    refreshStats: () => Promise<void>;
}

const ForumContext = createContext<ForumContextType | undefined>(undefined);

export function ForumProvider({ children }: { children: ReactNode }) {
    const [stats, setStats] = useState<CommunityStats | null>(null);

    const refreshStats = useCallback(async () => {
        try {
            const data = await statsApi.getCommunityStats();
            setStats(data);
        } catch (err) {
            console.error('Failed to refresh stats', err);
        }
    }, []);

    useEffect(() => {
        refreshStats();
    }, [refreshStats]);

    return (
        <ForumContext.Provider value={{ stats, refreshStats }}>
            {children}
        </ForumContext.Provider>
    );
}

export function useForum() {
    const context = useContext(ForumContext);
    if (context === undefined) {
        throw new Error('useForum must be used within a ForumProvider');
    }
    return context;
}
