"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const db_1 = __importDefault(require("../db"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
async function resetPassword() {
    const email = 'gaelchouipebreus@gmail.com';
    const newPassword = 'password';
    try {
        const hash = await bcryptjs_1.default.hash(newPassword, 10);
        console.log(`Resetting password for ${email} to '${newPassword}'...`);
        const [result] = await db_1.default.query(`UPDATE users SET password = ? WHERE email = ?`, [hash, email]);
        console.log('Update result:', result);
        // Verify
        const [rows] = await db_1.default.query(`SELECT password FROM users WHERE email = ?`, [email]);
        console.log('New hash in DB:', rows[0]?.password);
    }
    catch (err) {
        console.error('Error:', err);
    }
    finally {
        process.exit();
    }
}
resetPassword();
