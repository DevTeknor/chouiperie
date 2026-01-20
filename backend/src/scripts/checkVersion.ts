
import db from '../db';

async function checkVersion() {
    try {
        const [rows] = await db.query<any[]>('SELECT VERSION() as version');
        console.log('Database Version:', rows[0].version);
        
        // Test JSON_OBJECT support
        try {
            await db.query("SELECT JSON_OBJECT('test', 1)");
            console.log('JSON_OBJECT supported: YES');
        } catch (e) {
            console.log('JSON_OBJECT supported: NO');
        }

        process.exit(0);
    } catch (error) {
        console.error('Error checking version:', error);
        process.exit(1);
    }
}

checkVersion();
