"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const db_1 = __importDefault(require("../db"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
async function checkData() {
    console.log('--- Checking Database Content ---');
    // Users
    const [users] = await db_1.default.query('SELECT COUNT(*) as count FROM users');
    console.log(`Users: ${users[0].count}`);
    // Posts
    const [posts] = await db_1.default.query('SELECT COUNT(*) as count FROM posts');
    console.log(`Posts: ${posts[0].count}`);
    // Images in DB
    const [imagesDb] = await db_1.default.query('SELECT COUNT(*) as count FROM images');
    console.log(`Images (DB Records): ${imagesDb[0].count}`);
    // Notifications
    try {
        const [notifs] = await db_1.default.query('SELECT COUNT(*) as count FROM notifications');
        console.log(`Notifications: ${notifs[0].count}`);
    }
    catch (e) {
        console.log('Notifications table missing?');
    }
    console.log('\n--- Checking Physical Files ---');
    const uploadsDir = path_1.default.resolve(__dirname, '../../uploads');
    if (fs_1.default.existsSync(uploadsDir)) {
        // Recursive count or just simple listing if flat? 
        // Uploads are likely year/month structured based on insert statements I saw.
        // e.g. uploads/2024/10/italy.jpg
        console.log('Uploads directory exists.');
    }
    else {
        console.error('Uploads directory MISSING!');
    }
    process.exit(0);
}
checkData();
