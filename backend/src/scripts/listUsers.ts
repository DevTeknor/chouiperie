
import db from '../db';

async function listUsers() {
    const [rows] = await db.query('SELECT user_id, email, role_id FROM users');
    console.log('Users in DB:', rows);
    process.exit(0);
}

listUsers();
