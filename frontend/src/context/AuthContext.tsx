'use client';

import { useRouter } from 'next/navigation';
import { createContext, useEffect, useState, ReactNode, useContext } from 'react';
import { apiUrl } from '@/lib/api';
import { fetchWithAuth } from '@/lib/apiClient';

type Role = 'admin' | 'sci' | 'family' | 'guest' | null;

interface AuthenticatedUser {
    userId: number;
    firstname: string;
    lastname: string;
    email: string;
    role: Role;
    level: number;
    bio?: string;
    location?: string;
    avatar_url?: string;
    banner_url?: string;
}

interface AuthContextType {
    user: AuthenticatedUser | null;
    isAuthenticating: boolean;
    isAuthenticated: boolean;
    error: string | null;
    refetchUser: () => Promise<void>;
    logout: () => Promise<void>;
}

const initialState: AuthContextType = {
    user: null,
    isAuthenticating: true,
    isAuthenticated: false,
    error: null,
    refetchUser: async () => {},
    logout: async () => {},
};

const AuthContext = createContext<AuthContextType>(initialState);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<AuthenticatedUser | null>(null);
    const [isAuthenticating, setIsAuthenticating] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    const fetchUser = async () => {
        setIsAuthenticating(true);
        try {
            const res = await fetchWithAuth(apiUrl('/api/users/me'), {
                method: 'GET',
            });

            if (!res.ok) throw new Error('Non authentifié');

            const data = await res.json();

            setUser({
                userId: data.user_id,
                firstname: data.firstname,
                lastname: data.lastname,
                email: data.email,
                role: data.role,
                level: data.level,
                bio: data.bio,
                location: data.location,
                avatar_url: data.avatar_url,
                banner_url: data.banner_url,
            });
            setError(null);
        } catch (err: any) {
            setUser(null);
            setError(err.message);
        } finally {
            setIsAuthenticating(false);
        }
    };

    useEffect(() => {
        fetchUser();
    }, []);

    const logout = async () => {
        await fetchWithAuth(apiUrl('/api/auth/logout'), {
            method: 'POST',
        });
        setUser(null);
        router.replace('/');
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticating,
                isAuthenticated: !!user,
                error,
                refetchUser: fetchUser,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export default AuthContext;
