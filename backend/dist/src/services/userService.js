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
exports.deleteUserById = exports.updateUserById = exports.createUser = exports.getAllUsers = exports.getPublicProfileById = exports.getUserById = exports.getUserByEmail = exports.needsRehash = exports.verifyPassword = exports.hashPassword = void 0;
const userRepository = __importStar(require("../repositories/userRepository"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const argon2 = __importStar(require("argon2"));
const crypto_1 = __importDefault(require("crypto"));
// PEPPER: Retrieve from env or use default (WARNING in logs)
const PEPPER = process.env.PASSWORD_PEPPER || 'CHANGE_ME_IN_PROD_PEPPER_SECRET';
if (process.env.NODE_ENV === 'production' && PEPPER === 'CHANGE_ME_IN_PROD_PEPPER_SECRET') {
    console.warn('WARNING: Using default PEPPER in production! Set PASSWORD_PEPPER env var.');
}
// HELPER: Pepper + Hash
const hashPassword = async (password) => {
    const pepperedPassword = crypto_1.default.createHmac('sha256', PEPPER).update(password).digest('hex');
    return await argon2.hash(pepperedPassword, {
        type: argon2.argon2id,
        memoryCost: 2 ** 16, // 64MB
        timeCost: 3,
        parallelism: 1,
    });
};
exports.hashPassword = hashPassword;
// HELPER: Compare (Legacy Bcrypt support handled in authService usually, but helpful here)
// Actually userService mostly does CRUD. Auth logic is in authService.
// I will export `verifyPassword` to be used by authService.
const verifyPassword = async (password, hash) => {
    // 1. Try Argon2 (Current standard)
    // We need to pepper the input first
    const pepperedPassword = crypto_1.default.createHmac('sha256', PEPPER).update(password).digest('hex');
    try {
        if (await argon2.verify(hash, pepperedPassword)) {
            return true;
        }
    }
    catch (e) {
        // Not an argon2 hash, proceed to legacy check
    }
    // 2. Try Bcrypt (Legacy migration)
    // Old bcrypt hashes were NOT peppered. So we compare raw password.
    if (await bcryptjs_1.default.compare(password, hash)) {
        return true; // Match found with legacy hash
    }
    return false;
};
exports.verifyPassword = verifyPassword;
// Helper to check if hash needs migration (is it bcrypt?)
const needsRehash = (hash) => {
    return !hash.startsWith('$argon2');
};
exports.needsRehash = needsRehash;
const getUserByEmail = async (email) => {
    return await userRepository.getUserByEmail(email);
};
exports.getUserByEmail = getUserByEmail;
const getUserById = async (userId) => {
    return await userRepository.getUserById(userId);
};
exports.getUserById = getUserById;
const getPublicProfileById = async (userId) => {
    return await userRepository.getPublicProfileById(userId);
};
exports.getPublicProfileById = getPublicProfileById;
const getAllUsers = async () => {
    return await userRepository.getAllUsers();
};
exports.getAllUsers = getAllUsers;
const createUser = async (firstname, lastname, email, passwordRaw, roleId) => {
    // 1. Check existence
    const existingUser = await userRepository.getUserByEmail(email);
    if (existingUser) {
        throw new Error('Email déjà utilisé');
    }
    // 2. Hash password with Argon2 + Pepper
    const hashedPassword = await (0, exports.hashPassword)(passwordRaw);
    // 3. Create
    return await userRepository.createUser(firstname, lastname, email, hashedPassword, roleId);
};
exports.createUser = createUser;
const updateUserById = async (userId, firstname, lastname, email, passwordRaw, roleId) => {
    let finalPassword = '';
    if (passwordRaw) {
        finalPassword = await (0, exports.hashPassword)(passwordRaw);
    }
    else {
        const currentUser = await userRepository.getUserById(userId);
        if (!currentUser)
            return null;
        finalPassword = currentUser.password || '';
    }
    return await userRepository.updateUserById(userId, firstname, lastname, email, finalPassword, roleId);
};
exports.updateUserById = updateUserById;
const deleteUserById = async (userId) => {
    return await userRepository.deleteUserById(userId);
};
exports.deleteUserById = deleteUserById;
