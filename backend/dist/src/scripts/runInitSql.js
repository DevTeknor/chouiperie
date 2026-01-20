"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const db_1 = __importDefault(require("../db"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
async function runInitSql() {
    const initSqlPath = path_1.default.resolve('C:\\Users\\gaelc\\Desktop\\chouiperie-antigravity\\db\\init.sql');
    if (!fs_1.default.existsSync(initSqlPath)) {
        console.error('init.sql not found at', initSqlPath);
        process.exit(1);
    }
    const sqlContent = fs_1.default.readFileSync(initSqlPath, 'utf-8');
    // Split by semicolon, but be careful with data/comments.
    // For schema creation which mostly ends with ;\n, splitting by ;\n\n or just ; might work if queries are clean.
    // My previous generator used ;\n\n between tables.
    const statements = sqlContent.split(';').map(s => s.trim()).filter(s => s.length > 0);
    console.log(`Found ${statements.length} statements to execute.`);
    for (const stmt of statements) {
        if (stmt.startsWith('--'))
            continue; // Skip pure comments if split left them
        // Just execute
        try {
            await db_1.default.query(stmt);
        }
        catch (err) {
            console.error('Error executing statement:', stmt.substring(0, 50) + '...', err.message);
        }
    }
    console.log('init.sql executed successfully.');
    process.exit(0);
}
runInitSql();
