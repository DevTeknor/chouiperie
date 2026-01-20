"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const db_1 = __importDefault(require("../db"));
async function listUsers() {
    const [rows] = await db_1.default.query('SELECT user_id, email, role_id FROM users');
    console.log('Users in DB:', rows);
    process.exit(0);
}
listUsers();
