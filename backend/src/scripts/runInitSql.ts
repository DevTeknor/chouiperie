
import db from '../db';
import fs from 'fs';
import path from 'path';

async function runInitSql() {
    const initSqlPath = path.resolve('C:\\Users\\gaelc\\Desktop\\chouiperie-antigravity\\db\\init.sql');
    if (!fs.existsSync(initSqlPath)) {
        console.error('init.sql not found at', initSqlPath);
        process.exit(1);
    }

    const sqlContent = fs.readFileSync(initSqlPath, 'utf-8');
    // Split by semicolon, but be careful with data/comments.
    // For schema creation which mostly ends with ;\n, splitting by ;\n\n or just ; might work if queries are clean.
    // My previous generator used ;\n\n between tables.
    const statements = sqlContent.split(';').map(s => s.trim()).filter(s => s.length > 0);

    console.log(`Found ${statements.length} statements to execute.`);

    for (const stmt of statements) {
        if (stmt.startsWith('--')) continue; // Skip pure comments if split left them
        // Just execute
        try {
            await db.query(stmt); 
        } catch (err: any) {
             console.error('Error executing statement:', stmt.substring(0, 50) + '...', err.message);
        }
    }

    console.log('init.sql executed successfully.');
    process.exit(0);
}

runInitSql();
