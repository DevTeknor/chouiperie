import jwt from 'jsonwebtoken';
import * as userRepository from '../repositories/userRepository';
import * as userService from './userService'; // Import verification helpers
import { User } from '../types';

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET || 'secret-access';
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET || 'secret-refresh';
const ACCESS_TOKEN_EXPIRE = '15m';
const REFRESH_TOKEN_EXPIRE = '7d';

/**
 * Service to handle Authentication logic
 */

export interface LoginResult {
    accessToken: string;
    refreshToken: string;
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

function generateRefreshToken(user: User) {
    return jwt.sign({ user_id: user.user_id }, REFRESH_TOKEN_SECRET, {
        expiresIn: REFRESH_TOKEN_EXPIRE,
    });
}

export const login = async (email: string, passwordRaw: string): Promise<LoginResult> => {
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
        // We use userService to hash and update. 
        // We need existing user data to call updateUserById which expects full object?
        // Let's check userService.updateUserById signature.
        // It expects firstname, lastname etc.
        // Efficient way: direct DB update or make repo method.
        // Let's rely on standard service update to be safe and consistent.
        await userService.updateUserById(
            user.user_id,
            user.firstname || '',
            user.lastname || '',
            user.email,
            passwordRaw, // Will be re-hashed by service
            user.role_id
        );
    }

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    return { accessToken, refreshToken };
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

    // MOCK EMAIL SENDING
    const resetLink = `http://localhost:3000/reset-password?token=${resetToken}`;
    console.log('===========================================================');
    console.log(`[AG-MAILER] Password Reset Request for ${email}`);
    console.log(`[AG-MAILER] Link: ${resetLink}`);
    console.log('===========================================================');
};
