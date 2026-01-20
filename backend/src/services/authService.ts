import jwt from 'jsonwebtoken';
import * as userRepository from '../repositories/userRepository';
import * as userService from './userService'; // Import verification helpers
import { User } from '../types';
import { sendPasswordResetEmail } from './emailService';

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET || 'secret-access';
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET || 'secret-refresh';
const ACCESS_TOKEN_EXPIRE = '15m'; // Short access token
const REFRESH_TOKEN_EXPIRE_SHORT = '1d'; // Standard session
const REFRESH_TOKEN_EXPIRE_LONG = '30d'; // Remember me

/**
 * Service to handle Authentication logic
 */

export interface RefreshResult {
    accessToken: string;
    user: User; // Useful to update client state if needed
}

export interface LoginResult {
    accessToken: string;
    refreshToken: string;
    refreshTokenMaxAge: number; // For cookie settings
}

function generateAccessToken(user: User) {
    return jwt.sign(
        {
            user_id: user.user_id,
            firstname: user.firstname,
            lastname: user.lastname,
            email: user.email,
            role: user.role,
            level: user.level,
        },
        ACCESS_TOKEN_SECRET,
        { expiresIn: ACCESS_TOKEN_EXPIRE }
    );
}

function generateRefreshToken(user: User, expiresIn: string | number) {
    return jwt.sign({ user_id: user.user_id }, REFRESH_TOKEN_SECRET, {
        expiresIn: expiresIn as any, // Cast to avoid strict literal check issues with jwt types
    });
}

export const login = async (email: string, passwordRaw: string, rememberMe: boolean = false): Promise<LoginResult> => {
    const user = await userRepository.getUserByEmail(email);

    if (!user) {
        throw new Error('Email invalide'); // OWASP: Generic error better, but keeping specific for now per user context
    }

    if (!user.password) {
        throw new Error('Erreur de compte (pas de password)');
    }

    // New Secure Verification (Argon2 + Check Legacy)
    const isPasswordValid = await userService.verifyPassword(passwordRaw, user.password);
    
    if (!isPasswordValid) {
        throw new Error('Mot de passe incorrect');
    }

    // Auto-Migration: If hash was legacy (Bcrypt), upgrade to Argon2+Pepper
    if (userService.needsRehash(user.password)) {
        console.log(`[Security] Migrating password for user ${user.email} to Argon2...`);
        await userService.updateUserById(
            user.user_id,
            user.firstname || '',
            user.lastname || '',
            user.email,
            passwordRaw, 
            user.role_id
        );
    }

    const accessToken = generateAccessToken(user);
    
    const expiresIn = rememberMe ? REFRESH_TOKEN_EXPIRE_LONG : REFRESH_TOKEN_EXPIRE_SHORT;
    const refreshToken = generateRefreshToken(user, expiresIn);
    
    // Calculate MaxAge in milliseconds for cookie
    // 1d = 24*60*60*1000 = 86400000
    // 30d = 30 * 86400000
    const oneDayMs = 24 * 60 * 60 * 1000;
    const refreshTokenMaxAge = rememberMe ? 30 * oneDayMs : oneDayMs;

    return { accessToken, refreshToken, refreshTokenMaxAge };
};

export const requestPasswordReset = async (email: string): Promise<void> => {
    const user = await userRepository.getUserByEmail(email);
    if (!user) {
        return; // Silent fail
    }

    // Generate a reset token (valid for 15 mins)
    const resetToken = jwt.sign(
        { user_id: user.user_id, type: 'reset' },
        ACCESS_TOKEN_SECRET, // Using access secret for simplicity, ideally dedicated secret
        { expiresIn: '15m' }
    );

    await sendPasswordResetEmail(email, resetToken);
};

export const resetPassword = async (token: string, newPasswordRaw: string): Promise<void> => {
    try {
        const decoded = jwt.verify(token, ACCESS_TOKEN_SECRET) as any;
        if (!decoded || decoded.type !== 'reset' || !decoded.user_id) {
            throw new Error('Token invalide');
        }

        const user = await userRepository.getUserById(decoded.user_id);
        if (!user) throw new Error('Utilisateur non trouvé');

        await userService.updateUserById(
            user.user_id,
            user.firstname || '',
            user.lastname || '',
            user.email,
            newPasswordRaw,
            user.role_id
        );

    } catch (error) {
        throw new Error('Token invalide ou expiré');
    }
};

export const refreshAccessToken = async (refreshToken: string): Promise<RefreshResult> => {
    try {
        const decoded = jwt.verify(refreshToken, REFRESH_TOKEN_SECRET) as any;
        if (!decoded || !decoded.user_id) {
            throw new Error('Token invalide');
        }

        const user = await userRepository.getUserById(decoded.user_id);
        if (!user) throw new Error('Utilisateur non trouvé');

        const accessToken = generateAccessToken(user);

        return { accessToken, user };
    } catch (error) {
        throw new Error('Refresh token invalide ou expiré');
    }
};
