"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const db_1 = __importDefault(require("../db"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
async function generateInitSql() {
    const tables = ['roles', 'users', 'posts', 'images', 'post_likes', 'notifications'];
    const outputPath = path_1.default.resolve(__dirname, '../../init.sql');
    let sqlContent = '-- Chouiperie Database Initialization\n\n';
    // Disable foreign key checks to avoid ordering issues during creation? 
    // Or just order correctly. roles > users > posts.
    // 'roles' is independent.
    // 'users' depends on 'roles'.
    // 'posts' depends on 'users'.
    // 'images' depends on 'posts'.
    // 'post_likes' depends on 'posts', 'users'.
    // 'notifications' depends on 'users', 'posts'.
    // The order in the array matches dependency order perfectly.
    for (const table of tables) {
        try {
            const [rows] = await db_1.default.query(`SHOW CREATE TABLE ${table}`);
            if (rows.length > 0) {
                let createSql = rows[0]['Create Table'];
                createSql = createSql.replace('CREATE TABLE', 'CREATE TABLE IF NOT EXISTS');
                sqlContent += `-- Table: ${table}\n${createSql};\n\n`;
            }
        }
        catch (err) {
            console.error(`Error dumping ${table}:`, err.message);
        }
    }
    // Add default roles if they don't exist
    sqlContent += `-- Default Roles\n`;
    sqlContent += `INSERT IGNORE INTO roles (role_id, name, level) VALUES (1, 'user', 1), (2, 'admin', 10);\n`;
    fs_1.default.writeFileSync(outputPath, sqlContent);
    console.log(`init.sql created at ${outputPath}`);
    process.exit(0);
}
generateInitSql();
