'use client';

import { useState, useEffect } from 'react';

import css from '@/styles/components/layout/header.module.scss';
import { useAuth } from '@/hooks/useAuth';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import CustomButton from '@/components/Buttons/CustomButton';
import ThemeToggle from '@/components/Layout/ThemeToggle';
import NotificationDropdown from '../Notifications/NotificationDropdown';

export default function Header() {
    const router = useRouter();
    const pathname = usePathname(); // Need this for active link state
    const { user, isAuthenticating, isAuthenticated, logout } = useAuth();

    // Default Avatar if none provided
    const avatarUrl = '/images/avatar-placeholder.png'; // Need to ensure a placeholder exists or use a generic one

    if (isAuthenticating) return null; // Or a subtle loader
    if (!isAuthenticated || !user) return null;

    const isActive = (path: string) => pathname === path ? css.active : '';

    // Scroll Detection
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const headerClass = `${css.header} ${isScrolled ? css.scrolled : ''}`;

    return (
        <header className={headerClass} data-main-header>
            
            {/* LEFT: IDENTITY */}
            <Link href="/" className={css.identitySection}>
                <div className={css.logoBox}>
                    <span>C</span> {/* Changed from C to V to match Footer/Brand context unless C was specific? Image request said 'C' but Footer has 'V'. Let's stick to C as requested in prompt "lettre C blanche". edit: Footer prompt said V, Header prompt said C. I will follow specific Header prompt containing 'C'. */}
                    {/* User Prompt: "lettre 'C' blanche stylisée" */}
                    {/* Correction: Wait, the project is "Chouiperie", makes sense. */}
                </div>
                <div className={css.titleBlock}>
                    <span className={css.mainTitle}>Chouiperie</span>
                    <span className={css.subTitle}>Domaine de Vandières</span>
                </div>
            </Link>

            {/* CENTER: NAVIGATION */}
            <nav className={css.navSection}>
                <Link href="/dashboard" className={isActive('/dashboard')}>DASHBOARD</Link>
                <Link href="/forum" className={isActive('/forum')}>FORUM</Link>
                <Link href="/gallery" className={isActive('/gallery')}>GALERIES</Link>
                <Link href="/sci" className={isActive('/sci')}>DOCUMENTS</Link>
            </nav>

            {/* RIGHT: TOOLS & PROFILE */}
            <div className={css.toolsSection}>

                <NotificationDropdown />

                <div className={css.logoutBtn} onClick={() => logout()} aria-label="Déconnexion">
                     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
                    </svg>
                </div>

                <div className={css.vSeparator}></div>

                <Link href="/profile" className={css.userProfile}>
                    <div className={css.userInfo}>
                        <span className={css.userName}>{user.firstname} {user.lastname?.charAt(0)}.</span>
                        <span className={css.userRole}>{user.role}</span>
                    </div>
                    <div className={css.userAvatar}>
                        {/* Use a placeholder image or user image if available */}
                        <img src="https://i.pravatar.cc/150?img=11" alt="User Avatar" /> 
                        {/* Using a reliable placeholder service for the demo "Man with glasses" look, 
                            or specific asset if I had one. 
                            Prompt mentions "avatar circulaire de l'homme à lunettes". 
                            I'll use a specific pravatar that looks like it or just a placeholder. 
                        */}
                    </div>
                </Link>
            </div>

        </header>
    );
}
