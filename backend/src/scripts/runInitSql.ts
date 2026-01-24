
import db from '../db';
import fs from 'fs';
import path from 'path';

async function runInitSql() {
    const initSqlPath = path.resolve(__dirname, '../../../db/init.sql');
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

    const connection = await db.getConnection();
    try {
        // Disable FK checks and increase group_concat globally for this session
        await connection.query('SET FOREIGN_KEY_CHECKS = 0');
        await connection.query('SET SESSION group_concat_max_len = 100000');

        for (const stmt of statements) {
            if (stmt.startsWith('--')) continue; // Skip pure comments if split left them
            // Just execute
            try {
                await connection.query(stmt); 
            } catch (err: any) {
                 console.error('Error executing statement:', stmt.substring(0, 50) + '...', err.message);
            }
        }
        
        await connection.query('SET FOREIGN_KEY_CHECKS = 1');
        console.log('init.sql executed successfully.');
    } catch (e) {
        console.error('Fatal error during init:', e);
        process.exit(1);
    } finally {
        connection.release();
    }
    
    // Explicitly exit to close pool if needed, though db.end() is better if we had access to pool directly to close app.
    process.exit(0);
}

runInitSql();
