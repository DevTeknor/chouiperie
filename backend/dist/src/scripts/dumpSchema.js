"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const db_1 = __importDefault(require("../db"));
async function dump() {
    const tables = ['roles', 'users', 'posts', 'images', 'post_likes', 'notifications'];
    console.log('-- Database Schema Dump');
    for (const table of tables) {
        try {
            const [rows] = await db_1.default.query(`SHOW CREATE TABLE ${table}`);
            if (rows.length > 0) {
                console.log(`\n-- Table structure for ${table}`);
                console.log(`DROP TABLE IF EXISTS ${table};`); // Optional: careful with this in init.sql if we want data preservation
                // Better to use IF NOT EXISTS logic, but SHOW CREATE TABLE usually gives CREATE TABLE `...`
                let createSql = rows[0]['Create Table'];
                // Add IF NOT EXISTS
                createSql = createSql.replace('CREATE TABLE', 'CREATE TABLE IF NOT EXISTS');
                console.log(createSql + ';');
            }
        }
        catch (err) {
            if (err.code === 'ER_NO_SUCH_TABLE') {
                console.log(`-- Table ${table} does not exist.`);
            }
            else {
                console.error(`-- Error dumping ${table}:`, err.message);
            }
        }
    }
    process.exit(0);
}
dump();
