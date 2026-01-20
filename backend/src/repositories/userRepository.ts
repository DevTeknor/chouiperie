import db from '../db';
import { User, OkPacket } from '../types';

export async function getUserByEmail(email: string): Promise<User | null> {
    const query = `
    SELECT u.user_id, u.firstname, u.lastname, u.email, u.password, r.name AS role, r.role_id, r.level
    FROM users u
    JOIN roles r ON u.role_id = r.role_id
    WHERE u.email = ?
  `;

    try {
        const [result] = await db.query<User[]>(query, [email]);
        if (result.length === 0) {
            return null;
        }
        return result[0];
    } catch (error) {
        console.error('Erreur getFullUserByEmail:', error);
        throw error;
    }
}

export async function getUserById(userId: number): Promise<User | null> {
    const query = `
    SELECT u.user_id, u.firstname, u.lastname, u.email, u.password, r.name AS role, r.role_id, r.level
    FROM users u
    JOIN roles r ON u.role_id = r.role_id
    WHERE u.user_id = ?
  `;

    try {
        const [result] = await db.query<User[]>(query, [userId]);
        if (result.length === 0) {
            return null;
        }
        return result[0];
    } catch (error) {
        console.error('Erreur getUserById:', error);
        throw error;
    }
}

export async function getPublicProfileById(userId: number): Promise<Omit<User, 'password'> | null> {
    const query = `
    SELECT u.user_id, u.firstname, u.lastname, u.email, r.name AS role, r.role_id, r.level
    FROM users u
    JOIN roles r ON u.role_id = r.role_id
    WHERE u.user_id = ?
  `;

    try {
        const [result] = await db.query<User[]>(query, [userId]);
        if (result.length === 0) {
            return null;
        }
        const { password, ...userWithoutPassword } = result[0];
        return userWithoutPassword;
    } catch (error) {
        console.error('Erreur getPublicProfileById:', error);
        throw error;
    }
}

export async function getAllUsers(): Promise<User[]> {
    const query = `
    SELECT u.user_id, u.firstname, u.lastname, u.email, r.name AS role, r.role_id, r.level
    FROM users u
    JOIN roles r ON u.role_id = r.role_id
    ORDER BY u.user_id
  `;

    try {
        const [result] = await db.query<User[]>(query);
        return result;
    } catch (error) {
        console.error('Erreur getAllUsers:', error);
        throw error;
    }
}

export async function createUser(
    firstname: string,
    lastname: string,
    email: string,
    password: string,
    roleId: number
): Promise<number> {
    const query = `
    INSERT INTO users (firstname, lastname, email, password, role_id)
    VALUES (?, ?, ?, ?, ?)
  `;

    try {
        const [result] = await db.query<OkPacket>(query, [
            firstname,
            lastname,
            email,
            password,
            roleId,
        ]);
        return result.insertId;
    } catch (error) {
        console.error('Erreur createUser:', error);
        throw error;
    }
}

export async function updateUserById(
    userId: number,
    firstname: string,
    lastname: string,
    email: string,
    password: string, // assumes hashed
    roleId: number
): Promise<number | null> {
    const query = `
    UPDATE users
    SET firstname = ?, lastname = ?, email = ?, password = ?, role_id = ?
    WHERE user_id = ?
  `;

    try {
        const [result] = await db.query<OkPacket>(query, [
            firstname,
            lastname,
            email,
            password,
            roleId,
            userId,
        ]);
        if (result.affectedRows === 0) {
            return null;
        }
        return result.affectedRows;
    } catch (error) {
        console.error('Erreur updateUserById:', error);
        throw error;
    }
}

export async function deleteUserById(userId: number): Promise<number | null> {
    const query = `
    DELETE FROM users
    WHERE user_id = ?
  `;

    try {
        const [result] = await db.query<OkPacket>(query, [userId]);
        if (result.affectedRows === 0) {
            return null;
        }
        return result.affectedRows;
    } catch (error) {
        console.error('Erreur deleteUserById:', error);
        throw error;
    }
}
