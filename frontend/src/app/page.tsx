'use client';

import css from '@/styles/pages/homePage.module.scss'
import { useState, useEffect, FormEvent } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const router = useRouter();

  useEffect(() => {
    async function checkAuth() {
      const res = await fetch('http://localhost:5000/home', {
        method: 'GET',
        credentials: 'include'
      });

      if (res.ok) {
        const data = await res.json();
        setMessage(data.message);
        setIsAuthenticated(true);
      } else {
        setIsAuthenticated(false);
      }
    }

    checkAuth();
  }, []);

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const res = await fetch('http://localhost:5000/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ email, password })
    });

    if (res.ok) {
      setIsAuthenticated(true);
      const data = await fetch('http://localhost:5000/home', {
        method: 'GET',
        credentials: 'include'
      }).then(res => res.json());
      setMessage(data.message);

      router.refresh();
    } else {
      alert('Identifiants invalides');
    }
  }

  async function handleLogout() {
    await fetch('http://localhost:5000/api/logout', {
      method: 'POST',
      credentials: 'include'
    });

    setIsAuthenticated(false);
    setEmail('');
    setPassword('');
    router.refresh();
  }

  if (isAuthenticated === null) {
    return <div>Chargement...</div>;
  }

  if (!isAuthenticated) {
    return (
      <main className={css.homePage}>
        <div>
          <h1>Se connecter</h1>
          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              />
            <input
              type="password"
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              />
            <button type="submit">Connexion</button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className={css.homePage}>
      <div>
        <h1>Landing Page protégée</h1>
        <p>{message}</p>
        <button onClick={handleLogout}>Déconnexion</button>
      </div>
    </main>
  );
}
