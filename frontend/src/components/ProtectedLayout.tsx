'use client';

import { ReactNode, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter, usePathname } from 'next/navigation';
import Header from './Layout/Header';
import Footer from './Layout/Footer';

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

    // If authenticating OR (not authenticated AND protected route), show loader
    // This prevents the "blank page" (null return) while waiting for the redirect to /login
    if (isAuthenticating || (!isAuthenticated && !isPublicRoute)) {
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

    return (
        <>
            <Header />
            <div style={{ paddingTop: '90px', minHeight: 'calc(100vh - 80px)' }}>
                {children}
            </div>
            <Footer />
        </>
    );
}
