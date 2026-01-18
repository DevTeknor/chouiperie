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
exports.requestPasswordReset = exports.login = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const userRepository = __importStar(require("../repositories/userRepository"));
const userService = __importStar(require("./userService")); // Import verification helpers
const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET || 'secret-access';
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET || 'secret-refresh';
const ACCESS_TOKEN_EXPIRE = '15m';
const REFRESH_TOKEN_EXPIRE = '7d';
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
function generateRefreshToken(user) {
    return jsonwebtoken_1.default.sign({ user_id: user.user_id }, REFRESH_TOKEN_SECRET, {
        expiresIn: REFRESH_TOKEN_EXPIRE,
    });
}
const login = async (email, passwordRaw) => {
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
        await userService.updateUserById(user.user_id, user.firstname || '', user.lastname || '', user.email, passwordRaw, // Will be re-hashed by service
        user.role_id);
    }
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);
    return { accessToken, refreshToken };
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
    // MOCK EMAIL SENDING
    const resetLink = `http://localhost:3000/reset-password?token=${resetToken}`;
    console.log('===========================================================');
    console.log(`[AG-MAILER] Password Reset Request for ${email}`);
    console.log(`[AG-MAILER] Link: ${resetLink}`);
    console.log('===========================================================');
};
exports.requestPasswordReset = requestPasswordReset;
