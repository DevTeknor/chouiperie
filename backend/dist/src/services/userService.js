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
exports.deleteUserById = exports.updateUserById = exports.createUser = exports.getAllUsers = exports.getUserById = exports.getUserByEmail = void 0;
const userRepository = __importStar(require("../repositories/userRepository"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const getUserByEmail = async (email) => {
    return await userRepository.getUserByEmail(email);
};
exports.getUserByEmail = getUserByEmail;
const getUserById = async (userId) => {
    return await userRepository.getUserById(userId);
};
exports.getUserById = getUserById;
const getAllUsers = async () => {
    return await userRepository.getAllUsers();
};
exports.getAllUsers = getAllUsers;
const createUser = async (firstname, lastname, email, passwordRaw, roleId) => {
    // 1. Check existence (moved from controller)
    const existingUser = await userRepository.getUserByEmail(email);
    if (existingUser) {
        throw new Error('Email déjà utilisé'); // Service throws error, controller catches
    }
    // 2. Hash password
    const hashedPassword = await bcryptjs_1.default.hash(passwordRaw, 10);
    // 3. Create
    return await userRepository.createUser(firstname, lastname, email, hashedPassword, roleId);
};
exports.createUser = createUser;
const updateUserById = async (userId, firstname, lastname, email, passwordRaw, roleId) => {
    let finalPassword = '';
    // Logic: if password provided, hash it. If not, we need to KNOW the old password or handle it.
    // The repository `updateUserById` as currently defined overwrites password.
    // If we pass empty string, it corrupts the password.
    // We should fetch the user first to keep old password if keeping it constant?
    // OR we modify repository to dynamically set fields.
    // Since we are not rewriting repository logic completely (just moving files),
    // I will fetch the user here to preserve password if not provided.
    if (passwordRaw) {
        finalPassword = await bcryptjs_1.default.hash(passwordRaw, 10);
    }
    else {
        const currentUser = await userRepository.getUserById(userId);
        if (!currentUser)
            return null;
        // currentUser.password contains the hash
        finalPassword = currentUser.password || '';
    }
    return await userRepository.updateUserById(userId, firstname, lastname, email, finalPassword, roleId);
};
exports.updateUserById = updateUserById;
const deleteUserById = async (userId) => {
    return await userRepository.deleteUserById(userId);
};
exports.deleteUserById = deleteUserById;
