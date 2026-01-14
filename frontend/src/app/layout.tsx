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

import { ThemeProvider } from '@/context/ThemeContext';

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="fr">
            <body>
                <ThemeProvider>
                    <AuthProvider>
                        <ScrollToTop />
                        {children}
                    </AuthProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}
