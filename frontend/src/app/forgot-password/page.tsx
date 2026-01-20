'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setMessage('');
        setError('');

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/auth/forgot-password`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email }),
            });

            const data = await res.json();

            if (!res.ok) {
                // Security: usually we don't say if email failed unless generic error
                // Backend returns generic success or internal error.
                // If 500
                throw new Error(data.error || 'Erreur lors de la demande');
            }

            setMessage('Si un compte existe avec cet email, un lien de réinitialisation vous a été envoyé.');
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="container" style={{ maxWidth: '400px', margin: '50px auto' }}>
            <h1>Mot de passe oublié</h1>
            {message && <div className="alert-success">{message}</div>}
            {error && <div className="alert-error">{error}</div>}
            
            <form onSubmit={handleSubmit} className="card p-4">
                <div className="form-group mb-3">
                    <label>Email</label>
                    <input
                        type="email"
                        className="form-control"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <button 
                    type="submit" 
                    className="btn btn-primary w-100"
                    disabled={isLoading}
                >
                    {isLoading ? 'Envoi...' : 'Envoyer le lien'}
                </button>
            </form>
            <div className="text-center mt-3">
                <Link href="/login">Retour connexion</Link>
            </div>
        </div>
    );
}
