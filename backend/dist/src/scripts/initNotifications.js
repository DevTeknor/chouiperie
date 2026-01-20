"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const db_1 = __importDefault(require("../db"));
async function up() {
    const query = `
    CREATE TABLE IF NOT EXISTS notifications (
        notification_id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        actor_id INT NOT NULL,
        type ENUM('like', 'reply') NOT NULL,
        reference_id INT NOT NULL,
        is_read BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
        FOREIGN KEY (actor_id) REFERENCES users(user_id) ON DELETE CASCADE,
        FOREIGN KEY (reference_id) REFERENCES posts(post_id) ON DELETE CASCADE
    );
    `;
    try {
        console.log('Creating notifications table...');
        await db_1.default.query(query);
        console.log('Notifications table created successfully.');
        process.exit(0);
    }
    catch (error) {
        console.error('Error creating table:', error);
        process.exit(1);
    }
}
up();
