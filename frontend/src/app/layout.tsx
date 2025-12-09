import type { Metadata } from 'next';
import '@/app/globals.scss';
import { AuthProvider } from '@/context/AuthContext';
import ScrollToTop from '@/components/Assets/ScrollToTop';

export const metadata: Metadata = {
    title: 'Chouiperie',
    description: 'Chouiperie login and landing page',
    icons: {
        icon: '/chouiperie-home.png',
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="fr">
            <body>
                <AuthProvider>
                    <ScrollToTop />
                    {children}
                </AuthProvider>
            </body>
        </html>
    );
}
