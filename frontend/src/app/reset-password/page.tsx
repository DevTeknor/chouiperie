'use client';
import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';

function ResetPasswordForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const token = searchParams.get('token');

    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    if (!token) {
        return <div className="alert-error">Token manquant ou invalide.</div>;
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (password !== confirm) {
            setError('Les mots de passe ne correspondent pas');
            return;
        }

        if (password.length < 12) {
            setError('Le mot de passe doit faire au moins 12 caractères');
            return;
        }

        setIsLoading(true);

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/auth/reset-password`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ token, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || 'Erreur lors de la réinitialisation');
            }

            setSuccess(true);
            setTimeout(() => {
                router.push('/login');
            }, 3000);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    if (success) {
        return (
            <div className="container text-center mt-5">
                <h1 className="text-success">Succès !</h1>
                <p>Votre mot de passe a été modifié.</p>
                <p>Redirection vers la connexion...</p>
                <Link href="/login" className="btn btn-primary">Se connecter maintenant</Link>
            </div>
        );
    }

    return (
        <div className="container" style={{ maxWidth: '400px', margin: '50px auto' }}>
            <h1>Nouveau mot de passe</h1>
            {error && <div className="alert-error">{error}</div>}
            
            <form onSubmit={handleSubmit} className="card p-4">
                <div className="form-group mb-3">
                    <label>Nouveau mot de passe (min 12 chars)</label>
                    <input
                        type="password"
                        className="form-control"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        minLength={12}
                    />
                </div>
                <div className="form-group mb-3">
                    <label>Confirmer le mot de passe</label>
                    <input
                        type="password"
                        className="form-control"
                        value={confirm}
                        onChange={(e) => setConfirm(e.target.value)}
                        required
                    />
                </div>
                <button 
                    type="submit" 
                    className="btn btn-primary w-100"
                    disabled={isLoading}
                >
                    {isLoading ? 'Modification...' : 'Changer le mot de passe'}
                </button>
            </form>
        </div>
    );
}

export default function ResetPasswordPage() {
    return (
        <Suspense fallback={<div>Chargement...</div>}>
            <ResetPasswordForm />
        </Suspense>
    );
}
