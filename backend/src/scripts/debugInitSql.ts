
import db from '../db';
import fs from 'fs';
import path from 'path';

async function debugInitSql() {
    const initSqlPath = path.resolve('C:\\Users\\gaelc\\Desktop\\chouiperie-antigravity\\db\\init.sql');
    const sqlContent = fs.readFileSync(initSqlPath, 'utf-8');
    
    // Split by semicolon but preserve logic if possible. Simple split might break if ; is in strings.
    // Ideally we read the whole file if the driver supports multi-statements.
    // But mysql2 pool usually executes one query.
    // Let's try splitting by ";\n" or ";\r\n" which is safer for DDLs.
    const statements = sqlContent.split(/;\r?\n/);

    console.log(`Loaded ${statements.length} statements.`);

    for (let i = 0; i < statements.length; i++) {
        const stmt = statements[i].trim();
        if (!stmt || stmt.startsWith('--')) continue;

        try {
            await db.query(stmt);
        } catch (error: any) {
            console.error(`\nFAILED at statement #${i + 1}:`);
            console.error(stmt.substring(0, 200) + '...');
            console.error('ERROR:', error.message);
            // Don't exit, show what fails. But usually cascading fails follow.
        }
    }
    process.exit(0);
}

debugInitSql();
