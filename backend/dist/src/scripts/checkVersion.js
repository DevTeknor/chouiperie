"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const db_1 = __importDefault(require("../db"));
async function checkVersion() {
    try {
        const [rows] = await db_1.default.query('SELECT VERSION() as version');
        console.log('Database Version:', rows[0].version);
        // Test JSON_OBJECT support
        try {
            await db_1.default.query("SELECT JSON_OBJECT('test', 1)");
            console.log('JSON_OBJECT supported: YES');
        }
        catch (e) {
            console.log('JSON_OBJECT supported: NO');
        }
        process.exit(0);
    }
    catch (error) {
        console.error('Error checking version:', error);
        process.exit(1);
    }
}
checkVersion();
