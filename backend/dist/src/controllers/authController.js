"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.logout = exports.refresh = exports.resetPassword = exports.forgotPassword = exports.login = void 0;
const authService = __importStar(require("../services/authService"));
const isProd = process.env.NODE_ENV === 'production';
const cookieBaseOptions = {
    httpOnly: true,
    secure: isProd,
    sameSite: 'lax',
};
const login = async (req, res) => {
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
    }
    catch (err) {
        console.error('Erreur login :', err);
        if (err.message === 'Email invalide' || err.message === 'Mot de passe incorrect' || err.message === 'Erreur de compte (pas de password)') {
            return res.status(401).json({ error: err.message });
        }
        return res.status(500).json({ error: 'Erreur serveur' });
    }
};
exports.login = login;
const forgotPassword = async (req, res) => {
    const { email } = req.body;
    try {
        await authService.requestPasswordReset(email);
        // Always return success even if email doesn't exist for security
        return res.json({ message: 'Si l\'email existe, un lien a été envoyé.' });
    }
    catch (err) {
        console.error('Erreur forgotPassword :', err);
        return res.status(500).json({ error: 'Erreur serveur' });
    }
};
exports.forgotPassword = forgotPassword;
const resetPassword = async (req, res) => {
    const { token, password } = req.body;
    if (!token || !password) {
        return res.status(400).json({ error: 'Token et mot de passe requis' });
    }
    try {
        await authService.resetPassword(token, password);
        return res.json({ message: 'Mot de passe réinitialisé avec succès' });
    }
    catch (err) {
        console.error('Erreur resetPassword :', err);
        return res.status(400).json({ error: err.message });
    }
};
exports.resetPassword = resetPassword;
const refresh = async (req, res) => {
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
    }
    catch (err) {
        // Clear cookies if refresh fails (security)
        res.clearCookie('accessToken', cookieBaseOptions);
        res.clearCookie('refreshToken', cookieBaseOptions);
        return res.status(403).json({ error: 'Session expirée, veuillez vous reconnecter' });
    }
};
exports.refresh = refresh;
const logout = (req, res) => {
    res.clearCookie('accessToken', cookieBaseOptions);
    res.clearCookie('refreshToken', cookieBaseOptions);
    res.json({ message: 'Déconnexion réussie' });
};
exports.logout = logout;
