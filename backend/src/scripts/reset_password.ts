
import db from '../db';
import bcrypt from 'bcryptjs';

async function resetPassword() {
    const email = 'gaelchouipebreus@gmail.com';
    const newPassword = 'password';
    
    try {
        const hash = await bcrypt.hash(newPassword, 10);
        console.log(`Resetting password for ${email} to '${newPassword}'...`);
        
        const [result] = await db.query<any>(`UPDATE users SET password = ? WHERE email = ?`, [hash, email]);
        
        console.log('Update result:', result);
        
        // Verify
        const [rows] = await db.query<any[]>(`SELECT password FROM users WHERE email = ?`, [email]);
        console.log('New hash in DB:', rows[0]?.password);
        
    } catch (err) {
        console.error('Error:', err);
    } finally {
        process.exit();
    }
}

resetPassword();
