'use client';

import { ReactNode, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter, usePathname } from 'next/navigation';

export default function ProtectedLayout({ children }: { children: ReactNode }) {
    const { isAuthenticating, isAuthenticated } = useAuth();
    const router = useRouter();
    const pathname = usePathname();

    const isPublicRoute = pathname === '/login' || pathname === '/forgot-password' || pathname === '/401';

    useEffect(() => {
        if (!isAuthenticating && !isAuthenticated && !isPublicRoute) {
            router.replace('/login');
        }
    }, [isAuthenticating, isAuthenticated, router, pathname, isPublicRoute]);

    if (isPublicRoute) {
        return <>{children}</>;
    }

    if (isAuthenticating) {
        // You can replace this with a nice spinner or full-screen loader
        return (
            <div style={{ 
                height: '100vh', 
                width: '100vw', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                backgroundColor: '#000',
                color: '#fff' 
            }}>
                Chargement...
            </div>
        );
    }

    if (!isAuthenticated) {
        return null;
    }

    return <>{children}</>;
}
