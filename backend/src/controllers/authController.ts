import { Request, Response, CookieOptions } from 'express';
import * as authService from '../services/authService';

const isProd = process.env.NODE_ENV === 'production';
const cookieBaseOptions: CookieOptions = {
    httpOnly: true,
    secure: isProd,
    sameSite: 'lax',
};

export const login = async (req: Request, res: Response): Promise<any> => {
    const { email, password, rememberMe } = req.body;

    try {
        const { accessToken, refreshToken, refreshTokenMaxAge } = await authService.login(email, password, rememberMe);

        res.cookie('accessToken', accessToken, {
            ...cookieBaseOptions,
            maxAge: 30 * 60000, // 30 min
        });

        res.cookie('refreshToken', refreshToken, {
            ...cookieBaseOptions,
            maxAge: refreshTokenMaxAge,
        });

        return res.json({ message: 'Connexion réussie' });
    } catch (err: any) {
        console.error('Erreur login :', err);
        if (err.message === 'Email invalide' || err.message === 'Mot de passe incorrect' || err.message === 'Erreur de compte (pas de password)') {
            return res.status(401).json({ error: err.message });
        }
        return res.status(500).json({ error: 'Erreur serveur' });
    }
};

export const forgotPassword = async (req: Request, res: Response): Promise<any> => {
    const { email } = req.body;
    try {
        await authService.requestPasswordReset(email);
        // Always return success even if email doesn't exist for security
        return res.json({ message: 'Si l\'email existe, un lien a été envoyé.' });
    } catch (err: any) {
        console.error('Erreur forgotPassword :', err);
        return res.status(500).json({ error: 'Erreur serveur' });
    }
};

export const resetPassword = async (req: Request, res: Response): Promise<any> => {
    const { token, password } = req.body;

    if (!token || !password) {
        return res.status(400).json({ error: 'Token et mot de passe requis' });
    }

    try {
        await authService.resetPassword(token, password);
        return res.json({ message: 'Mot de passe réinitialisé avec succès' });
    } catch (err: any) {
        console.error('Erreur resetPassword :', err);
        return res.status(400).json({ error: err.message });
    }
};

export const refresh = async (req: Request, res: Response): Promise<any> => {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
        return res.status(401).json({ error: 'Refresh token manquant' });
    }

    try {
        const { accessToken } = await authService.refreshAccessToken(refreshToken);

        res.cookie('accessToken', accessToken, {
            ...cookieBaseOptions,
            maxAge: 30 * 60000, // 30 min
        });

        return res.json({ message: 'Token rafraîchi' });
    } catch (err: any) {
        // Clear cookies if refresh fails (security)
        res.clearCookie('accessToken', cookieBaseOptions);
        res.clearCookie('refreshToken', cookieBaseOptions);
        return res.status(403).json({ error: 'Session expirée, veuillez vous reconnecter' });
    }
};

export const logout = (req: Request, res: Response) => {
    res.clearCookie('accessToken', cookieBaseOptions);
    res.clearCookie('refreshToken', cookieBaseOptions);

    res.json({ message: 'Déconnexion réussie' });
};
