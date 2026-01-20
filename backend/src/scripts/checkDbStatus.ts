
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import path from 'path';

// Load env vars
const nodeEnv = process.env.NODE_ENV || 'development';
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

console.log('Testing DB Connection...');
console.log('Host:', process.env.DB_HOST);
console.log('Port:', process.env.DB_PORT);
console.log('User:', process.env.DB_USER);
console.log('DB Name:', process.env.DB_NAME);

async function testConnection() {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            database: process.env.DB_NAME || 'antigravity_chouiperie_db',
            port: Number(process.env.DB_PORT) || 3306
        });
        console.log('✅ Successfully connected to database!');
        await connection.end();
    } catch (error: any) {
        console.error('❌ Connection failed:', error.message);
        console.error('Code:', error.code);
    }
}

testConnection();
