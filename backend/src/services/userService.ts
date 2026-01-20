import * as userRepository from '../repositories/userRepository';
import bcrypt from 'bcryptjs';
import * as argon2 from 'argon2';
import crypto from 'crypto';
import { User } from '../types';

// PEPPER: Retrieve from env or use default (WARNING in logs)
const PEPPER = process.env.PASSWORD_PEPPER || 'CHANGE_ME_IN_PROD_PEPPER_SECRET';

if (process.env.NODE_ENV === 'production' && PEPPER === 'CHANGE_ME_IN_PROD_PEPPER_SECRET') {
    console.warn('WARNING: Using default PEPPER in production! Set PASSWORD_PEPPER env var.');
}

// HELPER: Pepper + Hash
export const hashPassword = async (password: string): Promise<string> => {
    const pepperedPassword = crypto.createHmac('sha256', PEPPER).update(password).digest('hex');
    return await argon2.hash(pepperedPassword, {
        type: argon2.argon2id,
        memoryCost: 2 ** 16, // 64MB
        timeCost: 3,
        parallelism: 1,
    });
};

// HELPER: Compare (Legacy Bcrypt support handled in authService usually, but helpful here)
// Actually userService mostly does CRUD. Auth logic is in authService.
// I will export `verifyPassword` to be used by authService.
export const verifyPassword = async (password: string, hash: string): Promise<boolean> => {
    // 1. Try Argon2 (Current standard)
    // We need to pepper the input first
    const pepperedPassword = crypto.createHmac('sha256', PEPPER).update(password).digest('hex');
    try {
        if (await argon2.verify(hash, pepperedPassword)) {
            return true;
        }
    } catch (e) {
        // Not an argon2 hash, proceed to legacy check
    }

    // 2. Try Bcrypt (Legacy migration)
    // Old bcrypt hashes were NOT peppered. So we compare raw password.
    if (await bcrypt.compare(password, hash)) {
        return true; // Match found with legacy hash
    }

    return false;
};

// Helper to check if hash needs migration (is it bcrypt?)
export const needsRehash = (hash: string): boolean => {
    return !hash.startsWith('$argon2');
};

export const getUserByEmail = async (email: string): Promise<User | null> => {
    return await userRepository.getUserByEmail(email);
};

export const getUserById = async (userId: number): Promise<User | null> => {
    return await userRepository.getUserById(userId);
};

export const getPublicProfileById = async (userId: number): Promise<Omit<User, 'password'> | null> => {
    return await userRepository.getPublicProfileById(userId);
};

export const getAllUsers = async (): Promise<User[]> => {
    return await userRepository.getAllUsers();
};

export const createUser = async (
    firstname: string,
    lastname: string,
    email: string,
    passwordRaw: string,
    roleId: number
): Promise<number> => {
    // 1. Check existence
    const existingUser = await userRepository.getUserByEmail(email);
    if (existingUser) {
        throw new Error('Email déjà utilisé');
    }

    // 2. Hash password with Argon2 + Pepper
    const hashedPassword = await hashPassword(passwordRaw);

    // 3. Create
    return await userRepository.createUser(
        firstname,
        lastname,
        email,
        hashedPassword,
        roleId
    );
};

export const updateUserById = async (
    userId: number,
    firstname: string,
    lastname: string,
    email: string,
    passwordRaw: string | undefined, 
    roleId: number
): Promise<number | null> => {
    let finalPassword = '';
    
    if (passwordRaw) {
        finalPassword = await hashPassword(passwordRaw);
    } else {
        const currentUser = await userRepository.getUserById(userId);
        if (!currentUser) return null;
        finalPassword = currentUser.password || ''; 
    }

    return await userRepository.updateUserById(
        userId,
        firstname,
        lastname,
        email,
        finalPassword,
        roleId
    );
};

export const deleteUserById = async (userId: number): Promise<number | null> => {
    return await userRepository.deleteUserById(userId);
};
