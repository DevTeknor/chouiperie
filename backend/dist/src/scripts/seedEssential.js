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
const db_1 = __importDefault(require("../db"));
const userService = __importStar(require("../services/userService"));
async function seed() {
    console.log('Seeding essential data...');
    try {
        // 1. Ensure Roles (IGNORE to skip if exists)
        await db_1.default.query(`
            INSERT IGNORE INTO roles (role_id, name, level) VALUES 
            (1, 'admin', 100), 
            (2, 'sci', 75), 
            (3, 'family', 50), 
            (4, 'guest', 25), 
            (5, 'demo', 0)
        `);
        console.log('Roles seeded.');
        // 2. Create Admin User
        const adminEmail = 'gael@admin.com';
        const existing = await userService.getUserByEmail(adminEmail);
        if (existing) {
            console.log('User gael@admin.com already exists. Updating password...');
            await userService.updateUserById(existing.user_id, existing.firstname || 'Gaël', existing.lastname || 'Admin', existing.email, 'root', // Reset to root
            1 // Admin role
            );
        }
        else {
            console.log('Creating user gael@admin.com...');
            await userService.createUser('Gaël', 'Admin', adminEmail, 'root', // Password
            1 // Admin role
            );
        }
        console.log('Seeding complete. Login with gael@admin.com / root');
        process.exit(0);
    }
    catch (error) {
        console.error('Seeding failed:', error);
        process.exit(1);
    }
}
seed();
