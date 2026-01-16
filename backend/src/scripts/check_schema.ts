
import db from '../db';

async function checkSchema() {
    try {
        const [rows] = await db.query<any[]>('SHOW TABLES');
        const tables = rows.map(r => Object.values(r)[0]);
        console.log('Tables:', tables);
        
        for (const t of tables) {
            if (t === 'tags' || t === 'image_tags') {
                 console.log(`\nDESCRIBE ${t}:`);
                 const [cols] = await db.query(`DESCRIBE ${t}`);
                 console.log(cols);
            }
        }

    } catch (err) {
        console.error('Error:', err);
    } finally {
        process.exit();
    }
}

checkSchema();
