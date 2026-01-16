import * as userRepository from '../repositories/userRepository';
import bcrypt from 'bcryptjs';
import { User } from '../types';

export const getUserByEmail = async (email: string): Promise<User | null> => {
    return await userRepository.getUserByEmail(email);
};

export const getUserById = async (userId: number): Promise<User | null> => {
    return await userRepository.getUserById(userId);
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
    // 1. Check existence (moved from controller)
    const existingUser = await userRepository.getUserByEmail(email);
    if (existingUser) {
        throw new Error('Email déjà utilisé'); // Service throws error, controller catches
    }

    // 2. Hash password
    const hashedPassword = await bcrypt.hash(passwordRaw, 10);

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
    
    // Logic: if password provided, hash it. If not, we need to KNOW the old password or handle it.
    // The repository `updateUserById` as currently defined overwrites password.
    // If we pass empty string, it corrupts the password.
    // We should fetch the user first to keep old password if keeping it constant?
    // OR we modify repository to dynamically set fields.
    // Since we are not rewriting repository logic completely (just moving files),
    // I will fetch the user here to preserve password if not provided.
    
    if (passwordRaw) {
        finalPassword = await bcrypt.hash(passwordRaw, 10);
    } else {
        const currentUser = await userRepository.getUserById(userId);
        if (!currentUser) return null;
        // currentUser.password contains the hash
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
