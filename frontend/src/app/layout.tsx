
import type { Metadata } from 'next';
import '@/app/globals.scss';
import { AuthProvider } from '@/context/AuthContext';
import Header from '@/components/Layout/Header';
import Footer from '@/components/Layout/Footer';
import ScrollToTop from '@/components/Layout/ScrollToTop';
import { ThemeProvider } from '@/context/ThemeContext';
import ProtectedLayout from '@/components/ProtectedLayout';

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
                <ThemeProvider>
                    <AuthProvider>
                        <ProtectedLayout>
                            <ScrollToTop />
                            {children}
                        </ProtectedLayout>
                    </AuthProvider>
                </ThemeProvider>
                <div id="modal-root" />
            </body>
        </html>
    );
}
