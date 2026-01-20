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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.refreshAccessToken = exports.resetPassword = exports.requestPasswordReset = exports.login = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const userRepository = __importStar(require("../repositories/userRepository"));
const userService = __importStar(require("./userService")); // Import verification helpers
const emailService_1 = require("./emailService");
const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET || 'secret-access';
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET || 'secret-refresh';
const ACCESS_TOKEN_EXPIRE = '15m'; // Short access token
const REFRESH_TOKEN_EXPIRE_SHORT = '1d'; // Standard session
const REFRESH_TOKEN_EXPIRE_LONG = '30d'; // Remember me
function generateAccessToken(user) {
    return jsonwebtoken_1.default.sign({
        user_id: user.user_id,
        firstname: user.firstname,
        lastname: user.lastname,
        email: user.email,
        role: user.role,
        level: user.level,
    }, ACCESS_TOKEN_SECRET, { expiresIn: ACCESS_TOKEN_EXPIRE });
}
function generateRefreshToken(user, expiresIn) {
    return jsonwebtoken_1.default.sign({ user_id: user.user_id }, REFRESH_TOKEN_SECRET, {
        expiresIn: expiresIn, // Cast to avoid strict literal check issues with jwt types
    });
}
const login = async (email, passwordRaw, rememberMe = false) => {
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
        await userService.updateUserById(user.user_id, user.firstname || '', user.lastname || '', user.email, passwordRaw, user.role_id);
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
exports.login = login;
const requestPasswordReset = async (email) => {
    const user = await userRepository.getUserByEmail(email);
    if (!user) {
        return; // Silent fail
    }
    // Generate a reset token (valid for 15 mins)
    const resetToken = jsonwebtoken_1.default.sign({ user_id: user.user_id, type: 'reset' }, ACCESS_TOKEN_SECRET, // Using access secret for simplicity, ideally dedicated secret
    { expiresIn: '15m' });
    await (0, emailService_1.sendPasswordResetEmail)(email, resetToken);
};
exports.requestPasswordReset = requestPasswordReset;
const resetPassword = async (token, newPasswordRaw) => {
    try {
        const decoded = jsonwebtoken_1.default.verify(token, ACCESS_TOKEN_SECRET);
        if (!decoded || decoded.type !== 'reset' || !decoded.user_id) {
            throw new Error('Token invalide');
        }
        const user = await userRepository.getUserById(decoded.user_id);
        if (!user)
            throw new Error('Utilisateur non trouvé');
        await userService.updateUserById(user.user_id, user.firstname || '', user.lastname || '', user.email, newPasswordRaw, user.role_id);
    }
    catch (error) {
        throw new Error('Token invalide ou expiré');
    }
};
exports.resetPassword = resetPassword;
const refreshAccessToken = async (refreshToken) => {
    try {
        const decoded = jsonwebtoken_1.default.verify(refreshToken, REFRESH_TOKEN_SECRET);
        if (!decoded || !decoded.user_id) {
            throw new Error('Token invalide');
        }
        const user = await userRepository.getUserById(decoded.user_id);
        if (!user)
            throw new Error('Utilisateur non trouvé');
        const accessToken = generateAccessToken(user);
        return { accessToken, user };
    }
    catch (error) {
        throw new Error('Refresh token invalide ou expiré');
    }
};
exports.refreshAccessToken = refreshAccessToken;
