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
    firstname: string | undefined,
    lastname: string | undefined,
    email: string | undefined,
    passwordRaw: string | undefined, 
    roleId: number | undefined,
    bio?: string,
    location?: string
): Promise<number | null> => {
    
    // Check if we need to fetch current user (for password or role or missing fields)
    const currentUser = await userRepository.getUserById(userId);
    if (!currentUser) return null;

    console.log('[DEBUG] userService.updateUserById - currentUser fetched:', currentUser);


    let finalPassword = '';
    
    if (passwordRaw) {
        finalPassword = await hashPassword(passwordRaw);
    } else {
        finalPassword = currentUser.password || ''; 
    }

    const finalRoleId = roleId !== undefined ? roleId : currentUser.role_id;
    const finalFirstname = firstname !== undefined ? firstname : (currentUser.firstname || '');
    const finalLastname = lastname !== undefined ? lastname : (currentUser.lastname || '');
    const finalEmail = email !== undefined ? email : currentUser.email;

    const result = await userRepository.updateUserById(
        userId,
        finalFirstname,
        finalLastname,
        finalEmail,
        finalPassword,
        finalRoleId,
        bio,
        location
    );

    // If result is null (0 rows affected), it means no changes were needed, 
    // but the user DOES exist (we checked above). So we return 0 to indicate success.
    if (result === null) {
        return 0;
    }
    return result;
};

export const updateUserMedia = async (
    userId: number,
    type: 'avatar' | 'banner',
    file: Express.Multer.File
): Promise<string> => {
    // 1. Determine URL path (assuming file is already uploaded by middleware to a temp or final location)
    // Actually, controller handles upload and passes file object. Use the filename/path.
    // Assuming 'uploads/' is static served.
    
    const filePath = `uploads/profiles/${file.filename}`; // Adjust based on your upload Middleware path logic
    const dbField = type === 'avatar' ? 'avatar_url' : 'banner_url';

    // 2. Update DB
    await userRepository.updateUserMedia(userId, dbField, filePath);
    
    return filePath;
};

export const deleteUserById = async (userId: number): Promise<number | null> => {
    return await userRepository.deleteUserById(userId);
};
