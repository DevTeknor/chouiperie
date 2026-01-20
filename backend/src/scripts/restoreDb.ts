
import mysql from 'mysql2/promise';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import * as userService from '../services/userService';

// Load env
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

async function restoreDb() {
    console.log('Starting DB Restore...');

    const initSqlPath = path.resolve('C:\\Users\\gaelc\\Desktop\\chouiperie-antigravity\\db\\init.sql');
    if (!fs.existsSync(initSqlPath)) {
        console.error('init.sql not found!');
        process.exit(1);
    }
    const sqlContent = fs.readFileSync(initSqlPath, 'utf-8');
    
    // Connect WITHOUT database selected
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT),
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        multipleStatements: true // Allow executing the whole file at once if possible
    });

    try {
        console.log('Connected to MySQL.');
        
        // Execute the whole script at once using multipleStatements support
        // This handles DROP, CREATE, USE properly in sequence.
        console.log('Executing init.sql...');
        await connection.query(sqlContent);
        console.log('init.sql executed successfully.');

        // Now we need to set the admin password to 'root' because init.sql uses a legacy hash
        // We need to use our userService (which uses the pool).
        // BUT the pool might be invalid if it was connected to the dropped DB.
        // We should wait or rely on a new connection. 
        // userService imports '../db' which creates the pool on module load.
        // Since we are running this as a script, it loaded once. 
        // It might need valid connection.
        
        // Let's close the restoration connection first.
        await connection.end();

        console.log('Updating Admin Password...');
        // We can just use the pool now, it handles reconnection usually.
        // We need to import userService dynamically or rely on retries?
        // Let's try direct update.
        
        // We might need to wait a bit for DB to be ready?
        
        const adminEmail = 'gael@admin.com';
        // We can't use userService easily if the pool is confused. 
        // But let's try.
        
        // Re-import db to ensure it connects to the new DB?
        // Actually, we can just run the Seed logic here manually or call the function.
        
        await userService.updateUserById(
            1, // Assuming ID 1 is Admin as per init.sql
            'Gaël',
            'Admin',
            'gael@admin.com',
            'root',
            1
        );
        console.log('Admin password reset to root.');

    } catch (error: any) {
        console.error('Restore Failed:', error);
        process.exit(1);
    }

    process.exit(0);
}

restoreDb();
