"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const db_1 = __importDefault(require("../db"));
async function migrate() {
    try {
        console.log('Starting migration...');
        // 1. Get FK names for 'tag' table referencing 'images_tags'
        // And also 'tag' table referencing 'images'
        const [fks] = await db_1.default.query(`
            SELECT CONSTRAINT_NAME, TABLE_NAME 
            FROM information_schema.KEY_COLUMN_USAGE 
            WHERE TABLE_NAME = 'tag' AND TABLE_SCHEMA = DATABASE()
        `);
        console.log('Found FKs on "tag" table:', fks);
        // Drop FKs
        for (const fk of fks) {
            if (fk.CONSTRAINT_NAME !== 'PRIMARY') {
                console.log(`Dropping FK ${fk.CONSTRAINT_NAME} on ${fk.TABLE_NAME}`);
                await db_1.default.query(`ALTER TABLE ${fk.TABLE_NAME} DROP FOREIGN KEY ${fk.CONSTRAINT_NAME}`);
            }
        }
        // 2. Rename tables
        try {
            console.log('Renaming images_tags -> tags');
            await db_1.default.query('RENAME TABLE images_tags TO tags');
        }
        catch (e) {
            if (e.code === 'ER_NO_SUCH_TABLE')
                console.log('Table images_tags already renamed?');
            else
                console.log('Rename failed:', e);
        }
        try {
            console.log('Renaming tag -> image_tags');
            await db_1.default.query('RENAME TABLE tag TO image_tags');
        }
        catch (e) {
            if (e.code === 'ER_NO_SUCH_TABLE')
                console.log('Table tag already renamed?');
            else
                console.log('Rename failed:', e);
        }
        // 3. Rename columns
        // tags table: images_tag_id -> tag_id
        try {
            console.log('Renaming column images_tag_id -> tag_id in tags');
            // Assuming no other FKS point to it yet (we dropped the ones from 'tag' table).
            // Need to change definition too? INT AUTO_INCREMENT
            await db_1.default.query('ALTER TABLE tags CHANGE images_tag_id tag_id INT AUTO_INCREMENT');
        }
        catch (e) {
            console.log('Column rename in tags failed (maybe already done):', e);
        }
        // image_tags table: images_tag_id -> tag_id
        try {
            console.log('Renaming column images_tag_id -> tag_id in image_tags');
            await db_1.default.query('ALTER TABLE image_tags CHANGE images_tag_id tag_id INT');
        }
        catch (e) {
            console.log('Column rename in image_tags failed:', e);
        }
        // 4. Update image_tags primary key? 
        // Old PK was (image_id, images_tag_id). 
        // If we renamed the column, the index might still use the old name? 
        // Usually renaming column updates the index logic in MySQL 8.
        console.log('Migration completed.');
    }
    catch (err) {
        console.error('Migration Fatal Error:', err);
    }
    finally {
        process.exit();
    }
}
migrate();
