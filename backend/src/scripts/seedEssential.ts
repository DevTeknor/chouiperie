
import db from '../db';
import * as userService from '../services/userService';

async function seed() {
    console.log('Seeding essential data...');

    try {
        // 1. Ensure Roles (IGNORE to skip if exists)
        await db.query(`
            INSERT IGNORE INTO roles (role_id, name, level) VALUES 
            (1, 'admin', 100), 
            (2, 'sci', 75), 
            (3, 'family', 50), 
            (4, 'guest', 25), 
            (5, 'demo', 0)
        `);
        console.log('Roles seeded.');

        // 2. Create Admin User
        const adminEmail = 'gael@admin.com';
        const existing = await userService.getUserByEmail(adminEmail);
        
        if (existing) {
            console.log('User gael@admin.com already exists. Updating password...');
            await userService.updateUserById(
                existing.user_id,
                existing.firstname || 'Gaël',
                existing.lastname || 'Admin',
                existing.email,
                'root', // Reset to root
                1 // Admin role
            );
        } else {
            console.log('Creating user gael@admin.com...');
            await userService.createUser(
                'Gaël',
                'Admin',
                adminEmail,
                'root', // Password
                1 // Admin role
            );
        }

        console.log('Seeding complete. Login with gael@admin.com / root');
        process.exit(0);

    } catch (error) {
        console.error('Seeding failed:', error);
        process.exit(1);
    }
}

seed();
