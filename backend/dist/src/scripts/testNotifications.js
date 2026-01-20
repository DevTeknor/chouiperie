"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const db_1 = __importDefault(require("../db"));
async function test() {
    console.log('Testing Notification Query...');
    const userId = 1; // Assuming user 1 exists
    const query = `
        SELECT 
            n.*,
            u.firstname as actor_firstname,
            u.lastname as actor_lastname,
            p.title as post_title
        FROM notifications n
        JOIN users u ON n.actor_id = u.user_id
        LEFT JOIN posts p ON n.reference_id = p.post_id
        WHERE n.user_id = ?
        ORDER BY n.created_at DESC
        LIMIT 50
    `;
    try {
        const [rows] = await db_1.default.query(query, [userId]);
        console.log('Query Success!');
        console.log('Result count:', rows.length);
        console.log('First row:', rows[0]);
        process.exit(0);
    }
    catch (error) {
        console.error('Query Failed:', error);
        process.exit(1);
    }
}
test();
