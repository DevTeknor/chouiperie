'use client';

import { useRouter } from 'next/navigation';
import { createContext, useEffect, useState, ReactNode } from 'react';
import { apiUrl } from '@/lib/api';

type Role = 'admin' | 'sci' | 'family' | 'guest' | null;

interface AuthenticatedUser {
    userId: number;
    firstname: string;
    lastname: string;
    email: string;
    role: Role;
    level: number;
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
            const res = await fetch(apiUrl('/api/users/me'), {
                credentials: 'include',
            });

            if (!res.ok) throw new Error('Non authentifié');

            const data = await res.json();

            setUser({
                userId: data.userId,
                firstname: data.firstname,
                lastname: data.lastname,
                email: data.email,
                role: data.role,
                level: data.level,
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
        await fetch(apiUrl('/api/auth/logout'), {
            method: 'POST',
            credentials: 'include',
        });
        setUser(null);
        router.push('/');
        window.location.reload();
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

export default AuthContext;
