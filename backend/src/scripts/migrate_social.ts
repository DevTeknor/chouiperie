
import db from '../db';

async function migrateSocial() {
    console.log('Starting Social Media Migration...');

    try {
        // 1. Add parent_id to posts
        console.log('Adding parent_id column to posts table...');
        try {
            await db.query(`
                ALTER TABLE posts
                ADD COLUMN parent_id INT NULL,
                ADD CONSTRAINT fk_post_parent FOREIGN KEY (parent_id) REFERENCES posts(post_id) ON DELETE CASCADE
            `);
            console.log('parent_id column added.');
        } catch (err: any) {
            if (err.code === 'ER_DUP_FIELDNAME') {
                console.log('parent_id column already exists. Skipping.');
            } else {
                throw err;
            }
        }

        // 2. Create post_likes table
        console.log('Creating post_likes table...');
        await db.query(`
            CREATE TABLE IF NOT EXISTS post_likes (
                user_id INT NOT NULL,
                post_id INT NOT NULL,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                PRIMARY KEY (user_id, post_id),
                FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
                FOREIGN KEY (post_id) REFERENCES posts(post_id) ON DELETE CASCADE
            )
        `);
        console.log('post_likes table created.');

        console.log('Migration completed successfully.');
    } catch (error) {
        console.error('Migration failed:', error);
    } finally {
        process.exit();
    }
}

migrateSocial();
