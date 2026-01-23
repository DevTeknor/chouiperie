import type { Metadata } from 'next';
import ProtectedLayout from '@/components/ProtectedLayout';

export const metadata: Metadata = {
    title: 'Chouiperie',
    description: 'Chouiperie documents page',
    icons: {
        icon: '/chouiperie-home.png',
    },
};

export default function DocumentsLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return <>{children}</>;
}
