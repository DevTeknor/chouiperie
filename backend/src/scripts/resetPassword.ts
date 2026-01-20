
import * as userService from '../services/userService';
import * as userRepository from '../repositories/userRepository';

async function reset() {
    console.log('Resetting password for gael@admin.com...');
    
    try {
        const user = await userRepository.getUserByEmail('gael@admin.com');
        if (!user) {
            console.error('User gael@admin.com not found!');
            process.exit(1);
        }

        await userService.updateUserById(
            user.user_id,
            user.firstname || '',
            user.lastname || '',
            user.email,
            'root', // New password
            user.role_id
        );

        console.log('Password successfully reset to "root"');
        process.exit(0);
    } catch (error) {
        console.error('Error resetting password:', error);
        process.exit(1);
    }
}

reset();
