"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserByEmail = getUserByEmail;
exports.getUserById = getUserById;
exports.getPublicProfileById = getPublicProfileById;
exports.getAllUsers = getAllUsers;
exports.createUser = createUser;
exports.updateUserById = updateUserById;
exports.deleteUserById = deleteUserById;
const db_1 = __importDefault(require("../db"));
async function getUserByEmail(email) {
    const query = `
    SELECT u.user_id, u.firstname, u.lastname, u.email, u.password, r.name AS role, r.role_id, r.level
    FROM users u
    JOIN roles r ON u.role_id = r.role_id
    WHERE u.email = ?
  `;
    try {
        const [result] = await db_1.default.query(query, [email]);
        if (result.length === 0) {
            return null;
        }
        return result[0];
    }
    catch (error) {
        console.error('Erreur getFullUserByEmail:', error);
        throw error;
    }
}
async function getUserById(userId) {
    const query = `
    SELECT u.user_id, u.firstname, u.lastname, u.email, u.password, r.name AS role, r.role_id, r.level
    FROM users u
    JOIN roles r ON u.role_id = r.role_id
    WHERE u.user_id = ?
  `;
    try {
        const [result] = await db_1.default.query(query, [userId]);
        if (result.length === 0) {
            return null;
        }
        return result[0];
    }
    catch (error) {
        console.error('Erreur getUserById:', error);
        throw error;
    }
}
async function getPublicProfileById(userId) {
    const query = `
    SELECT u.user_id, u.firstname, u.lastname, u.email, r.name AS role, r.role_id, r.level
    FROM users u
    JOIN roles r ON u.role_id = r.role_id
    WHERE u.user_id = ?
  `;
    try {
        const [result] = await db_1.default.query(query, [userId]);
        if (result.length === 0) {
            return null;
        }
        const { password, ...userWithoutPassword } = result[0];
        return userWithoutPassword;
    }
    catch (error) {
        console.error('Erreur getPublicProfileById:', error);
        throw error;
    }
}
async function getAllUsers() {
    const query = `
    SELECT u.user_id, u.firstname, u.lastname, u.email, r.name AS role, r.role_id, r.level
    FROM users u
    JOIN roles r ON u.role_id = r.role_id
    ORDER BY u.user_id
  `;
    try {
        const [result] = await db_1.default.query(query);
        return result;
    }
    catch (error) {
        console.error('Erreur getAllUsers:', error);
        throw error;
    }
}
async function createUser(firstname, lastname, email, password, roleId) {
    const query = `
    INSERT INTO users (firstname, lastname, email, password, role_id)
    VALUES (?, ?, ?, ?, ?)
  `;
    try {
        const [result] = await db_1.default.query(query, [
            firstname,
            lastname,
            email,
            password,
            roleId,
        ]);
        return result.insertId;
    }
    catch (error) {
        console.error('Erreur createUser:', error);
        throw error;
    }
}
async function updateUserById(userId, firstname, lastname, email, password, // assumes hashed
roleId) {
    const query = `
    UPDATE users
    SET firstname = ?, lastname = ?, email = ?, password = ?, role_id = ?
    WHERE user_id = ?
  `;
    try {
        const [result] = await db_1.default.query(query, [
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
    }
    catch (error) {
        console.error('Erreur updateUserById:', error);
        throw error;
    }
}
async function deleteUserById(userId) {
    const query = `
    DELETE FROM users
    WHERE user_id = ?
  `;
    try {
        const [result] = await db_1.default.query(query, [userId]);
        if (result.affectedRows === 0) {
            return null;
        }
        return result.affectedRows;
    }
    catch (error) {
        console.error('Erreur deleteUserById:', error);
        throw error;
    }
}
