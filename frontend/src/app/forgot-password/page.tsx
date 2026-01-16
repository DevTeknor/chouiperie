'use client';

import { useState } from 'react';
import styles from '@/styles/pages/loginPage.module.scss'; // Reuse login styles
import { apiUrl } from '@/lib/api';
import Link from 'next/link';

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setStatus('idle');
        setMessage('');

        try {
            const res = await fetch(apiUrl('/api/auth/forgot-password'), {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || 'Une erreur est survenue.');
            }

            setStatus('success');
            setMessage('Si un compte existe avec cet email, un lien de réinitialisation vous a été envoyé.');
        } catch (err: any) {
            setStatus('error');
            setMessage(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.loginContainer}>
            <div className={styles.background}>
                <div className={styles.bgImage}></div>
                <div className={styles.bgImage}></div>
            </div>

            <main className={styles.content}>
                <header className={styles.header}>
                     <span className={styles.privateDomain}>
                        <span>Domaine Privé de<br />Vandières</span>
                    </span>
                    <h1 className={styles.title}>Chouiperie</h1>
                    <p className={styles.subtitle}>Réinitialisation du mot de passe</p>
                </header>

                <article className={styles.formContainer}>
                    {status === 'success' ? (
                        <div style={{ textAlign: 'center', color: 'white' }}>
                            <p style={{ marginBottom: '2rem', lineHeight: '1.6' }}>{message}</p>
                            <Link href="/login" className={styles.loginButton} style={{ textDecoration: 'none' }}>
                                Retour à la connexion
                            </Link>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className={styles.form}>
                            {status === 'error' && (
                                <div style={{ color: '#ff6b6b', fontSize: '0.9rem', textAlign: 'center' }}>
                                    {message}
                                </div>
                            )}

                            <div className={styles.inputGroup}>
                                <div className={styles.icon}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                        <polyline points="22,6 12,13 2,6" />
                                    </svg>
                                </div>
                                <input
                                    type="email"
                                    placeholder="Votre adresse email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    disabled={loading}
                                />
                            </div>

                            <button type="submit" className={styles.loginButton} disabled={loading}>
                                {loading ? 'Envoi en cours...' : 'ENVOYER LE LIEN'}
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="5" y1="12" x2="19" y2="12"></line>
                                    <polyline points="12 5 19 12 12 19"></polyline>
                                </svg>
                            </button>

                            <div className={styles.footer} style={{ justifyContent: 'center', marginTop: '1rem' }}>
                                <Link href="/login">Retour à la connexion</Link>
                            </div>
                        </form>
                    )}
                </article>

                 <footer className={styles.footer}>
                    <a href="#">Support</a>
                    <span>© 2026 VANDIÈRES</span>
                </footer>
            </main>
        </div>
    );
}
