"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const db_1 = __importDefault(require("../db"));
async function checkSchema() {
    try {
        const [rows] = await db_1.default.query('SHOW TABLES');
        const tables = rows.map(r => Object.values(r)[0]);
        console.log('Tables:', tables);
        for (const t of tables) {
            if (t === 'tags' || t === 'image_tags') {
                console.log(`\nDESCRIBE ${t}:`);
                const [cols] = await db_1.default.query(`DESCRIBE ${t}`);
                console.log(cols);
            }
        }
    }
    catch (err) {
        console.error('Error:', err);
    }
    finally {
        process.exit();
    }
}
checkSchema();
