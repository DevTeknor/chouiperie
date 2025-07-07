'use client';

import { ReactNode, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';

export default function ProtectedLayout({ children }: { children: ReactNode }) {
    const { isAuthenticating, isAuthenticated } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isAuthenticating && !isAuthenticated) {
            router.replace('/401');
        }
    }, [isAuthenticating, isAuthenticated]);

    if (isAuthenticating) {
        return <p>Vérification en cours…</p>;
    }
    if (!isAuthenticated) {
        return null;
    }
    return <>{children}</>;
}
