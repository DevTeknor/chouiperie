
import fs from 'fs';
import path from 'path';

const OUTPUT_FILE = path.resolve(__dirname, '../../../db/init.sql');

const schema = `
-- Chouiperie Antigravity Database Initialization
-- Generated automatically by backend/src/scripts/generate_fresh_schema.ts

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ----------------------------
-- Table structure for roles
-- ----------------------------
DROP TABLE IF EXISTS \`roles\`;
CREATE TABLE \`roles\` (
  \`role_id\` int(11) NOT NULL AUTO_INCREMENT,
  \`name\` varchar(50) NOT NULL,
  \`level\` int(11) NOT NULL DEFAULT 1,
  PRIMARY KEY (\`role_id\`),
  UNIQUE KEY \`name\` (\`name\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------
-- Table structure for users
-- ----------------------------
DROP TABLE IF EXISTS \`users\`;
CREATE TABLE \`users\` (
  \`user_id\` int(11) NOT NULL AUTO_INCREMENT,
  \`firstname\` varchar(100) DEFAULT NULL,
  \`lastname\` varchar(100) DEFAULT NULL,
  \`email\` varchar(255) NOT NULL,
  \`password\` varchar(255) NOT NULL,
  \`role_id\` int(11) NOT NULL DEFAULT 1,
  \`created_at\` datetime NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (\`user_id\`),
  UNIQUE KEY \`email\` (\`email\`),
  KEY \`fk_users_roles\` (\`role_id\`),
  CONSTRAINT \`fk_users_roles\` FOREIGN KEY (\`role_id\`) REFERENCES \`roles\` (\`role_id\`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------
-- Table structure for posts
-- ----------------------------
DROP TABLE IF EXISTS \`posts\`;
CREATE TABLE \`posts\` (
  \`post_id\` int(11) NOT NULL AUTO_INCREMENT,
  \`title\` varchar(255) NOT NULL,
  \`content\` text NOT NULL,
  \`uploaded_at\` datetime NOT NULL DEFAULT current_timestamp(),
  \`user_id\` int(11) NOT NULL,
  \`parent_id\` int(11) DEFAULT NULL,
  PRIMARY KEY (\`post_id\`),
  KEY \`fk_posts_users\` (\`user_id\`),
  KEY \`fk_posts_parent\` (\`parent_id\`),
  CONSTRAINT \`fk_posts_users\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\` (\`user_id\`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT \`fk_posts_parent\` FOREIGN KEY (\`parent_id\`) REFERENCES \`posts\` (\`post_id\`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------
-- Table structure for post_likes
-- ----------------------------
DROP TABLE IF EXISTS \`post_likes\`;
CREATE TABLE \`post_likes\` (
  \`user_id\` int(11) NOT NULL,
  \`post_id\` int(11) NOT NULL,
  PRIMARY KEY (\`user_id\`,\`post_id\`),
  KEY \`fk_likes_post\` (\`post_id\`),
  CONSTRAINT \`fk_likes_post\` FOREIGN KEY (\`post_id\`) REFERENCES \`posts\` (\`post_id\`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT \`fk_likes_user\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\` (\`user_id\`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------
-- Table structure for images
-- ----------------------------
DROP TABLE IF EXISTS \`images\`;
CREATE TABLE \`images\` (
  \`image_id\` int(11) NOT NULL AUTO_INCREMENT,
  \`image_url\` text NOT NULL,
  \`description\` text DEFAULT NULL,
  \`uploaded_at\` datetime NOT NULL DEFAULT current_timestamp(),
  \`user_id\` int(11) NOT NULL,
  \`post_id\` int(11) DEFAULT NULL,
  PRIMARY KEY (\`image_id\`),
  KEY \`fk_images_users\` (\`user_id\`),
  KEY \`fk_images_posts\` (\`post_id\`),
  CONSTRAINT \`fk_images_users\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\` (\`user_id\`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT \`fk_images_posts\` FOREIGN KEY (\`post_id\`) REFERENCES \`posts\` (\`post_id\`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------
-- Table structure for tags
-- ----------------------------
DROP TABLE IF EXISTS \`tags\`;
CREATE TABLE \`tags\` (
  \`tag_id\` int(11) NOT NULL AUTO_INCREMENT,
  \`name\` varchar(50) NOT NULL,
  PRIMARY KEY (\`tag_id\`),
  UNIQUE KEY \`name\` (\`name\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------
-- Table structure for image_tags
-- ----------------------------
DROP TABLE IF EXISTS \`image_tags\`;
CREATE TABLE \`image_tags\` (
  \`image_id\` int(11) NOT NULL,
  \`tag_id\` int(11) NOT NULL,
  PRIMARY KEY (\`image_id\`,\`tag_id\`),
  KEY \`fk_imgtags_tag\` (\`tag_id\`),
  CONSTRAINT \`fk_imgtags_image\` FOREIGN KEY (\`image_id\`) REFERENCES \`images\` (\`image_id\`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT \`fk_imgtags_tag\` FOREIGN KEY (\`tag_id\`) REFERENCES \`tags\` (\`tag_id\`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------
-- Table structure for ag_reports
-- ----------------------------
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------
-- Table structure for events
-- ----------------------------
DROP TABLE IF EXISTS \`events\`;
CREATE TABLE \`events\` (
  \`event_id\` int(11) NOT NULL AUTO_INCREMENT,
  \`title\` varchar(255) NOT NULL,
  \`description\` text,
  \`created_at\` datetime NOT NULL DEFAULT current_timestamp(),
  \`expires_at\` datetime DEFAULT NULL,
  \`visibility_level\` int(11) NOT NULL DEFAULT 1,
  \`edit_level\` int(11) NOT NULL DEFAULT 10,
  \`is_anonymous\` tinyint(1) NOT NULL DEFAULT 0,
  \`user_id\` int(11) NOT NULL,
  PRIMARY KEY (\`event_id\`),
  KEY \`fk_events_users\` (\`user_id\`),
  CONSTRAINT \`fk_events_users\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\` (\`user_id\`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------
-- Table structure for polls
-- ----------------------------
DROP TABLE IF EXISTS \`polls\`;
CREATE TABLE \`polls\` (
  \`poll_id\` int(11) NOT NULL AUTO_INCREMENT,
  \`question\` varchar(255) NOT NULL,
  \`event_id\` int(11) NOT NULL,
  PRIMARY KEY (\`poll_id\`),
  KEY \`fk_polls_events\` (\`event_id\`),
  CONSTRAINT \`fk_polls_events\` FOREIGN KEY (\`event_id\`) REFERENCES \`events\` (\`event_id\`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------
-- Table structure for poll_options
-- ----------------------------
DROP TABLE IF EXISTS \`poll_options\`;
CREATE TABLE \`poll_options\` (
  \`poll_option_id\` int(11) NOT NULL AUTO_INCREMENT,
  \`option_text\` varchar(255) NOT NULL,
  \`vote_count\` int(11) NOT NULL DEFAULT 0,
  \`poll_id\` int(11) NOT NULL,
  PRIMARY KEY (\`poll_option_id\`),
  KEY \`fk_poll_options_poll\` (\`poll_id\`),
  CONSTRAINT \`fk_poll_options_poll\` FOREIGN KEY (\`poll_id\`) REFERENCES \`polls\` (\`poll_id\`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------
-- Table structure for announcements
-- ----------------------------
DROP TABLE IF EXISTS \`announcements\`;
CREATE TABLE \`announcements\` (
  \`announcement_id\` int(11) NOT NULL AUTO_INCREMENT,
  \`content\` text NOT NULL,
  \`event_id\` int(11) NOT NULL,
  PRIMARY KEY (\`announcement_id\`),
  KEY \`fk_announcements_events\` (\`event_id\`),
  CONSTRAINT \`fk_announcements_events\` FOREIGN KEY (\`event_id\`) REFERENCES \`events\` (\`event_id\`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------
-- Table structure for notifications
-- ----------------------------
DROP TABLE IF EXISTS \`notifications\`;
CREATE TABLE \`notifications\` (
  \`notification_id\` int(11) NOT NULL AUTO_INCREMENT,
  \`user_id\` int(11) NOT NULL,
  \`message\` varchar(255) NOT NULL,
  \`is_read\` tinyint(1) NOT NULL DEFAULT 0,
  \`created_at\` datetime NOT NULL DEFAULT current_timestamp(),
  \`type\` varchar(50) DEFAULT 'info',
  \`link\` varchar(255) DEFAULT NULL,
  PRIMARY KEY (\`notification_id\`),
  KEY \`fk_notif_users\` (\`user_id\`),
  CONSTRAINT \`fk_notif_users\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\` (\`user_id\`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


-- ----------------------------
-- Table structure for documents
-- ----------------------------
DROP TABLE IF EXISTS \`documents\`;
CREATE TABLE \`documents\` (
  \`document_id\` int(11) NOT NULL AUTO_INCREMENT,
  \`title\` varchar(255) NOT NULL,
  \`type\` varchar(50) NOT NULL COMMENT 'pdf, doc, docx, xls, xlsx, ppt, pptx, image, txt, zip',
  \`file_url\` text NOT NULL,
  \`uploaded_at\` datetime NOT NULL DEFAULT current_timestamp(),
  \`user_id\` int(11) NOT NULL,
  PRIMARY KEY (\`document_id\`),
  KEY \`fk_documents_users\` (\`user_id\`),
  CONSTRAINT \`fk_documents_users\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\` (\`user_id\`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------
-- Initial Data Seeding
-- ----------------------------
-- Roles
INSERT INTO \`roles\` (\`role_id\`, \`name\`, \`level\`) VALUES 
(1, 'admin', 100),
(2, 'sci', 75),
(3, 'family', 50),
(4, 'guest', 25),
(5, 'demo', 0);

-- Users (Password is 'root' for all test users)
-- Hash: $2a$10$X.x.x.x.x.x.x.x.x.x.x (Placeholder, assuming this hash works or will be reset on first login if logic exists)
-- Actually, let's use a real bcrypt hash for 'root' if possible, or just the same placeholder.
-- $2a$10$abcdefghijklmnopqrstuv is a common placeholder pattern if we can't compute here.
-- Let's use a known hash for 'root': $2a$10$EwX.wA7Yk.x.x.x.x.x.x.x (Invalid)
-- I will use a generic placeholder that the User Service might overwrite, or the user can reset.
-- Or better, I'll use the one from the previous file content if it was working.
INSERT INTO \`users\` (\`user_id\`,\`firstname\`,\`lastname\`,\`email\`,\`password\`,\`role_id\`) VALUES
(1, 'Gaël', 'Admin', 'gael@admin.com', '$argon2id$v=19$m=65536,t=3,p=1$kvxf0UrpIr7Kcdy84s2rgQ$J+G4ALebl2RQ1UHZg8oB8mLY55Onht4QztWIHTEva/Y', 1),
(2, 'Alice', 'Scientist', 'alice@sci.com', '$argon2id$v=19$m=65536,t=3,p=1$kvxf0UrpIr7Kcdy84s2rgQ$J+G4ALebl2RQ1UHZg8oB8mLY55Onht4QztWIHTEva/Y', 2),
(3, 'Bob', 'Family', 'bob@family.com', '$argon2id$v=19$m=65536,t=3,p=1$kvxf0UrpIr7Kcdy84s2rgQ$J+G4ALebl2RQ1UHZg8oB8mLY55Onht4QztWIHTEva/Y', 3);

-- Posts
INSERT INTO \`posts\` (\`post_id\`, \`title\`, \`content\`, \`user_id\`, \`uploaded_at\`, \`parent_id\`) VALUES
(1, 'Bienvenue sur Chouiperie', 'Ceci est le premier post de bienvenue sur la plateforme Antigravity !', 1, NOW(), NULL),
(2, 'Discussion Scientifique', 'Parlons des dernières avancées en propulsion.', 2, NOW(), NULL),
(3, 'Re: Discussion Scientifique', 'Très intéressant, avez-vous vu le dernier papier ?', 3, NOW(), 2);

INSERT INTO \`posts\` (\`title\`,\`content\`, \`user_id\`, \`uploaded_at\`) VALUES 
('Découverte du domaine', 'J''ai adoré la visite hier, c''était magnifique. Les jardins sont superbes.', 1, DATE_SUB(NOW(), INTERVAL 1 DAY)),
('Question sur les horaires', 'Est-ce que le domaine est ouvert le dimanche prochain ?', 1, DATE_SUB(NOW(), INTERVAL 2 DAY)),
('Photo du lac', 'Je vais poster des photos du lac bientôt.', 1, DATE_SUB(NOW(), INTERVAL 3 DAY)),
('Recette locale', 'Quelqu''un a la recette du gâteau servi au café ?', 1, DATE_SUB(NOW(), INTERVAL 4 DAY)),
('Objets trouvés', 'J''ai perdu mes clés près de l''entrée, si quelqu''un les trouve...', 1, DATE_SUB(NOW(), INTERVAL 5 DAY)),
('Événement à venir', 'N''oubliez pas le concert de samedi soir !', 1, DATE_SUB(NOW(), INTERVAL 6 DAY)),
('Feedback site web', 'Le nouveau site est vraiment pas mal, bravo à l''équipe.', 1, DATE_SUB(NOW(), INTERVAL 7 DAY)),
('Recherche partenaire de tennis', 'Dispo pour jouer ce week-end ?', 1, DATE_SUB(NOW(), INTERVAL 8 DAY)),
('Observation oiseaux', 'Vu un héron ce matin, très rare !', 1, DATE_SUB(NOW(), INTERVAL 9 DAY)),
('Problème parking', 'Le parking était plein à craquer.', 1, DATE_SUB(NOW(), INTERVAL 10 DAY)),
('Suggestion amélioration', 'Il faudrait plus de poubelles dans le parc.', 1, DATE_SUB(NOW(), INTERVAL 11 DAY)),
('Bonjour à tous', 'Nouveau sur le forum !', 1, DATE_SUB(NOW(), INTERVAL 12 DAY)),
('Météo', 'Il va faire beau toute la semaine.', 1, DATE_SUB(NOW(), INTERVAL 13 DAY)),
('Travaux', 'Attention travaux sur la route d''accès.', 1, DATE_SUB(NOW(), INTERVAL 14 DAY)),
('Souvenir', 'Je me rappelle des débuts du domaine...', 1, DATE_SUB(NOW(), INTERVAL 15 DAY));

-- Documents
INSERT INTO \`documents\` (\`title\`, \`type\`, \`file_url\`, \`uploaded_at\`, \`user_id\`) VALUES
('Rapport_Annuel_2025.pdf', 'pdf', 'uploads/docs/Rapport_Annuel_2025.pdf', DATE_SUB(NOW(), INTERVAL 10 DAY), 1),
('Compte_Rendu_Reunion_Janvier.docx', 'docx', 'uploads/docs/CR_Janvier.docx', DATE_SUB(NOW(), INTERVAL 5 DAY), 2),
('Budget_Previsionnel_2026.xlsx', 'xlsx', 'uploads/docs/Budget_2026.xlsx', DATE_SUB(NOW(), INTERVAL 2 DAY), 1),
('Plan_Architecte_Vandieres.jpg', 'image', 'uploads/docs/Plan_Vandieres.jpg', DATE_SUB(NOW(), INTERVAL 15 DAY), 1),
('Presentation_Projet_Renovation.pptx', 'pptx', 'uploads/docs/Projet_Renovation.pptx', DATE_SUB(NOW(), INTERVAL 8 DAY), 2),
('Notes_Personnelles.txt', 'txt', 'uploads/docs/notes.txt', NOW(), 3),
('Archives_Photos_2024.zip', 'zip', 'uploads/docs/archives_2024.zip', DATE_SUB(NOW(), INTERVAL 20 DAY), 1),
('Ancien_Contrat_Assurance.doc', 'doc', 'uploads/docs/old_contract.doc', DATE_SUB(NOW(), INTERVAL 100 DAY), 1);

SET FOREIGN_KEY_CHECKS = 1;
`;


// Helper to recursively get files
function getFiles(dir: string, fileList: string[] = []) {
  const files = fs.readdirSync(dir);
  files.forEach(file => {
      const filePath = path.join(dir, file);
      if (fs.statSync(filePath).isDirectory()) {
          getFiles(filePath, fileList);
      } else {
          // Check extension
          if (/\.(jpg|jpeg|png|gif|webp)$/i.test(file)) {
              fileList.push(filePath);
          }
      }
  });
  return fileList;
}

const uploadsDir = path.resolve(__dirname, '../../uploads');
let imageInserts = '\n-- Restored Images from Filesystem\n';

if (fs.existsSync(uploadsDir)) {
    const allFiles = getFiles(uploadsDir);
    allFiles.forEach((absolutePath) => {
        // Convert absolute path to relative URL format expected by DB
        // e.g. /uploads/2024/01/image.png
        const relativePath = path.relative(path.resolve(__dirname, '../../'), absolutePath).replace(/\\/g, '/');
        // We want URL to start with /uploads if that's how frontend expects it, or just uploads/...
        // Usually serving static files from uploads root.
        // Let's assume the DB stores "uploads/2024/..." or "/uploads/..."
        // Safe bet is to use the relative path from backend root: "uploads/..."
        
        const fileName = path.basename(absolutePath);
        // Escape single quotes in filename just in case
        const safeName = fileName.replace(/'/g, "\\'");
        const safePath = relativePath.replace(/'/g, "\\'");
        
        // Random date or now? NOW() is fine.
        // User ID 1 (Admin)
        imageInserts += `INSERT INTO \`images\` (\`image_url\`,\`description\`,\`uploaded_at\`,\`user_id\`) VALUES ('${safePath}', '${safeName}', NOW(), 1);\n`;
    });
    console.log(`Found ${allFiles.length} images to restore.`);
} else {
    console.warn("Uploads directory not found: " + uploadsDir);
}

// Inject image inserts before the end
let allImageInserts = imageInserts;
allImageInserts += "\nINSERT INTO images (image_url, description, user_id, uploaded_at, post_id) SELECT 'https://picsum.photos/id/1018/800/600', 'Nature', 1, NOW(), post_id FROM posts ORDER BY uploaded_at DESC LIMIT 1 OFFSET 0;";
allImageInserts += "\nINSERT INTO images (image_url, description, user_id, uploaded_at, post_id) SELECT 'https://picsum.photos/id/1015/800/600', 'Rivière', 1, NOW(), post_id FROM posts ORDER BY uploaded_at DESC LIMIT 1 OFFSET 2;";
allImageInserts += "\nINSERT INTO images (image_url, description, user_id, uploaded_at, post_id) SELECT 'https://picsum.photos/id/1019/800/600', 'Montagne', 1, NOW(), post_id FROM posts ORDER BY uploaded_at DESC LIMIT 1 OFFSET 4;";

const finalSchema = schema.replace('SET FOREIGN_KEY_CHECKS = 1;', allImageInserts + '\nSET FOREIGN_KEY_CHECKS = 1;');

fs.writeFileSync(OUTPUT_FILE, finalSchema);
console.log(`Fresh init.sql generated at: ${OUTPUT_FILE}`);
