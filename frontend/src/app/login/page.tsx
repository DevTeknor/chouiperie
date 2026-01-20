'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { apiUrl } from '@/lib/api';
import styles from '@/styles/pages/loginPage.module.scss';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [isExiting, setIsExiting] = useState(false); // Animation state
    const { refetchUser } = useAuth();
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const res = await fetch(apiUrl('/api/auth/login'), {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password, rememberMe }),
                credentials: 'include',
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.message || 'Échec de la connexion');
            }

            // Login successful
            await refetchUser();
            
            // Trigger exit animation
            setIsExiting(true);
            
            // Wait for animation to complete before redirecting
            setTimeout(() => {
                router.push('/');
            }, 800); // Match CSS transition duration

        } catch (err: any) {
            setError(err.message);
            setLoading(false); // Only stop loading on error
        }
    };

    return (
        <div className={styles.loginContainer}>
        {/* ... (background and header unchanged) */}
            <div className={styles.background}>
                 {/* Images are handled by CSS nth-child and animations, just need divs or imgs */}
                <div className={styles.bgImage}></div>
                <div className={styles.bgImage}></div>
            </div>

            <main className={`${styles.content} ${isExiting ? styles.exitActive : ''}`}>
                <header className={styles.header}>
                    <span className={styles.privateDomain}>
                        <span>Domaine Privé de<br />Vandières</span>
                    </span>
                    <h1 className={styles.title}>Chouiperie</h1>
                    <p className={styles.subtitle}>Accédez à vos archives personnelles.</p>
                </header>

                <form onSubmit={handleSubmit} className={styles.form}>
                    {error && <div style={{ color: '#ff4a54', marginBottom: '1rem' }}>{error}</div>}
                    
                    <div className={styles.inputGroup}>
                        {/* Mail Icon */}
                        <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                        </svg>
                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        {/* Lock Icon */}
                        <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                           <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                           <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                        </svg>
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Mot de passe"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                         <button 
                            type="button" 
                            className={styles.togglePassword}
                            onClick={() => setShowPassword(!showPassword)}
                            aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                        >
                            {showPassword ? (
                                // Eye Off Icon
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                                    <line x1="1" y1="1" x2="23" y2="23"></line>
                                </svg>
                            ) : (
                                // Eye Icon
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8-11-8-11-8z"></path>
                                    <circle cx="12" cy="12" r="3"></circle>
                                </svg>
                            )}
                        </button>
                    </div>

                    <div className={styles.formOptions}>
                        <label className={styles.checkbox}>
                            <input 
                                type="checkbox" 
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                            />
                            Rester connecté
                        </label>
                        <a href="/forgot-password" className={styles.forgotPassword}>
                            Mot de passe oublié ?
                        </a>
                    </div>

                    <button type="submit" className={styles.loginButton} disabled={loading}>
                        {loading ? 'Connexion...' : 'SE CONNECTER'}
                        {!loading && (
                            // Arrow Right Icon
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                                <polyline points="12 5 19 12 12 19"></polyline>
                            </svg>
                        )}
                    </button>
                </form>
                
                <footer className={styles.footer}>
                    <a href="#">Support</a>
                    <span>© 2026 Vandières</span>
                </footer>
            </main>
        </div>
    );
}
