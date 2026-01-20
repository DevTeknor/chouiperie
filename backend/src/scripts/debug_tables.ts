
import db from '../db';

async function listTables() {
    try {
        const [rows] = await db.query<any[]>('SHOW TABLES');
        console.log('Tables in DB:', rows);
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

listTables();
