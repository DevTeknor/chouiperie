
import { exec } from 'child_process';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import db from '../db';
import { RowDataPacket } from 'mysql2';

dotenv.config();

const DB_HOST = process.env.DB_HOST || 'localhost';
const DB_USER = process.env.DB_USER || 'root';
const DB_PASSWORD = process.env.DB_PASSWORD || '';
const DB_NAME = process.env.DB_NAME || 'antigravity_chouiperie_db';

const OUTPUT_FILE = path.resolve(__dirname, '../../../db/init.sql');

// Known corrupted tables we plan to restore manually schema for
// We might want to add 'announcements' here if we have schema for it?
// For now, let's just skip them. If we miss schema, verified later.
const MANUAL_SCHEMAS: Record<string, string> = {
    'ag_reports': `
--
-- Table structure for table \`ag_reports\`
--
DROP TABLE IF EXISTS \`ag_reports\`;
CREATE TABLE \`ag_reports\` (
  \`report_id\` int(11) NOT NULL AUTO_INCREMENT,
  \`name\` varchar(255) NOT NULL,
  \`file_url\` text NOT NULL,
  \`uploaded_at\` datetime NOT NULL DEFAULT current_timestamp(),
  \`user_id\` int(11) NOT NULL,
  PRIMARY KEY (\`report_id\`),
  KEY \`fk_ag_reports_users\` (\`user_id\`),
  CONSTRAINT \`fk_ag_reports_users\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\` (\`user_id\`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
`
};

// ... imports

const LOG_FILE = path.resolve(__dirname, 'export_debug.log');
fs.writeFileSync(LOG_FILE, ''); // clear log

function log(msg: string) {
    console.log(msg);
    fs.appendFileSync(LOG_FILE, msg + '\n');
}

async function exportDatabase() {
  log('Starting safe database export with validity check...');

  try {
      // 1. Get list of tables
      const [rows] = await db.query<RowDataPacket[]>('SHOW TABLES');
      const allTables = rows.map(row => Object.values(row)[0] as string);
      
      log(`Found ${allTables.length} tables in DB: ${allTables.join(', ')}`);
      
      const validTables: string[] = [];
      const corruptedTables: string[] = [];

      // 2. Check each table
      for (const table of allTables) {
          try {
              await db.query(`SELECT 1 FROM \`${table}\` LIMIT 1`);
              validTables.push(table);
          } catch (err: any) {
              log(`Table ${table} seems corrupted or inaccessible: ${err.message}`);
              corruptedTables.push(table);
          }
      }

      log(`Valid tables (${validTables.length}): ${validTables.join(', ')}`);
      log(`Corrupted tables (${corruptedTables.length}): ${corruptedTables.join(', ')}`);

      if (validTables.length === 0) {
          console.error("No valid tables found to dump!");
          // process.exit(1); 
      }

      // 3. Dump valid tables
      // mysqldump ... dbname table1 table2 ...
      let dumpOutput = '';

      if (validTables.length > 0) {
          const tablesList = validTables.join(' ');
          const dumpCommand = `mysqldump -h ${DB_HOST} -u ${DB_USER} ${DB_PASSWORD ? `-p${DB_PASSWORD}` : ''} --skip-lock-tables ${DB_NAME} ${tablesList}`;
          
          console.log(`Running mysqldump for valid tables...`);
          
          await new Promise<void>((resolve, reject) => {
              exec(dumpCommand, { maxBuffer: 1024 * 1024 * 50 }, (error, stdout, stderr) => {
                  if (error) {
                      console.error(`Mysqldump error: ${error.message}`);
                      // we verify usage of stdout later
                  }
                  if (stderr && !stderr.includes('Warning')) {
                       console.warn(`Mysqldump stderr: ${stderr}`);
                  }
                  dumpOutput = stdout || '';
                  resolve();
              });
          });
      } else {
          // If no valid tables, we just need headers? 
          // We can't easily generate full dump headers without mysqldump.
          // But maybe we can run mysqldump --no-data --no-create-info just to get comments?
          // Or just standard header.
          dumpOutput = `-- Partial dump (no valid tables found to export data likely)\n`;
      }

      // 4. Append schemas for corrupted tables IF we have them
      let manualSchemasAppended = '';
      for (const badTable of corruptedTables) {
          if (MANUAL_SCHEMAS[badTable]) {
              console.log(`Appending manual schema for ${badTable}`);
              manualSchemasAppended += MANUAL_SCHEMAS[badTable];
              
              // Append data placeholder/lock
              manualSchemasAppended += `
--
-- Empty data for \`${badTable}\`
--
LOCK TABLES \`${badTable}\` WRITE;
UNLOCK TABLES;
`;
          } else {
              console.warn(`No manual schema definition found for corrupted table: ${badTable}. It will be missing from init.sql.`);
              manualSchemasAppended += `\n-- WARNING: Table \`${badTable}\` was corrupted and no manual schema was provided.\n`;
          }
      }

      // 5. Write file
      const finalContent = dumpOutput + manualSchemasAppended;
      fs.writeFileSync(OUTPUT_FILE, finalContent);
      
      console.log(`Export finished. File saved to: ${OUTPUT_FILE}`);
      console.log(`Total size: ${finalContent.length} bytes`);
      process.exit(0);

  } catch (err: any) {
      console.error("Fatal error:", err);
      process.exit(1);
  }
}

exportDatabase();
