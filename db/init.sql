
-- Chouiperie Antigravity Database Initialization
-- Generated automatically by backend/src/scripts/generate_fresh_schema.ts

DROP DATABASE IF EXISTS `chouiperie_v1_db`;
CREATE DATABASE `chouiperie_v1_db`;
USE `chouiperie_v1_db`;

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ----------------------------
-- Table structure for roles
-- ----------------------------
DROP TABLE IF EXISTS `roles`;
CREATE TABLE `roles` (
  `role_id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(50) NOT NULL,
  `level` int(11) NOT NULL DEFAULT 1,
  PRIMARY KEY (`role_id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------
-- Table structure for users
-- ----------------------------
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `user_id` int(11) NOT NULL AUTO_INCREMENT,
  `firstname` varchar(100) DEFAULT NULL,
  `lastname` varchar(100) DEFAULT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `bio` text DEFAULT NULL,
  `location` varchar(255) DEFAULT NULL,
  `avatar_url` text DEFAULT NULL,
  `banner_url` text DEFAULT NULL,
  `username` varchar(100) DEFAULT NULL,
  `role_id` int(11) NOT NULL DEFAULT 1,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `email` (`email`),
  UNIQUE KEY `username` (`username`),
  KEY `fk_users_roles` (`role_id`),
  CONSTRAINT `fk_users_roles` FOREIGN KEY (`role_id`) REFERENCES `roles` (`role_id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------
-- Table structure for posts
-- ----------------------------
DROP TABLE IF EXISTS `posts`;
CREATE TABLE `posts` (
  `post_id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `content` text NOT NULL,
  `uploaded_at` datetime NOT NULL DEFAULT current_timestamp(),
  `user_id` int(11) NOT NULL,
  `parent_id` int(11) DEFAULT NULL,
  PRIMARY KEY (`post_id`),
  KEY `fk_posts_users` (`user_id`),
  KEY `fk_posts_parent` (`parent_id`),
  CONSTRAINT `fk_posts_users` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_posts_parent` FOREIGN KEY (`parent_id`) REFERENCES `posts` (`post_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------
-- Table structure for post_likes
-- ----------------------------
DROP TABLE IF EXISTS `post_likes`;
CREATE TABLE `post_likes` (
  `user_id` int(11) NOT NULL,
  `post_id` int(11) NOT NULL,
  PRIMARY KEY (`user_id`,`post_id`),
  KEY `fk_likes_post` (`post_id`),
  CONSTRAINT `fk_likes_post` FOREIGN KEY (`post_id`) REFERENCES `posts` (`post_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_likes_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------
-- Table structure for images
-- ----------------------------
DROP TABLE IF EXISTS `images`;
CREATE TABLE `images` (
  `image_id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) DEFAULT NULL,
  `image_url` text NOT NULL,
  `description` text DEFAULT NULL,
  `uploaded_at` datetime NOT NULL DEFAULT current_timestamp(),
  `user_id` int(11) NOT NULL,
  `post_id` int(11) DEFAULT NULL,
  PRIMARY KEY (`image_id`),
  KEY `fk_images_users` (`user_id`),
  KEY `fk_images_posts` (`post_id`),
  CONSTRAINT `fk_images_users` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_images_posts` FOREIGN KEY (`post_id`) REFERENCES `posts` (`post_id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------
-- Table structure for tags
-- ----------------------------
DROP TABLE IF EXISTS `tags`;
CREATE TABLE `tags` (
  `tag_id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(50) NOT NULL,
  PRIMARY KEY (`tag_id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------
-- Table structure for image_tags
-- ----------------------------
DROP TABLE IF EXISTS `image_tags`;
CREATE TABLE `image_tags` (
  `image_id` int(11) NOT NULL,
  `tag_id` int(11) NOT NULL,
  PRIMARY KEY (`image_id`,`tag_id`),
  KEY `fk_imgtags_tag` (`tag_id`),
  CONSTRAINT `fk_imgtags_image` FOREIGN KEY (`image_id`) REFERENCES `images` (`image_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_imgtags_tag` FOREIGN KEY (`tag_id`) REFERENCES `tags` (`tag_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------
-- Table structure for image_reactions
-- ----------------------------
DROP TABLE IF EXISTS `image_reactions`;
CREATE TABLE `image_reactions` (
    `user_id` INT NOT NULL,
    `image_id` INT NOT NULL,
    `reaction` VARCHAR(10) NOT NULL,
    PRIMARY KEY (`user_id`, `image_id`),
    CONSTRAINT `fk_imgreactions_users` FOREIGN KEY (`user_id`) REFERENCES `users`(`user_id`) ON DELETE CASCADE,
    CONSTRAINT `fk_imgreactions_images` FOREIGN KEY (`image_id`) REFERENCES `images`(`image_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------
-- Table structure for ag_reports
-- ----------------------------
DROP TABLE IF EXISTS `ag_reports`;
CREATE TABLE `ag_reports` (
  `report_id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `file_url` text NOT NULL,
  `uploaded_at` datetime NOT NULL DEFAULT current_timestamp(),
  `user_id` int(11) NOT NULL,
  PRIMARY KEY (`report_id`),
  KEY `fk_ag_reports_users` (`user_id`),
  CONSTRAINT `fk_ag_reports_users` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------
-- Table structure for events
-- ----------------------------
DROP TABLE IF EXISTS `events`;
CREATE TABLE `events` (
  `event_id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `description` text,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `expires_at` datetime DEFAULT NULL,
  `visibility_level` int(11) NOT NULL DEFAULT 1,
  `edit_level` int(11) NOT NULL DEFAULT 10,
  `is_anonymous` tinyint(1) NOT NULL DEFAULT 0,
  `user_id` int(11) NOT NULL,
  PRIMARY KEY (`event_id`),
  KEY `fk_events_users` (`user_id`),
  CONSTRAINT `fk_events_users` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------
-- Table structure for polls
-- ----------------------------
DROP TABLE IF EXISTS `polls`;
CREATE TABLE `polls` (
  `poll_id` int(11) NOT NULL AUTO_INCREMENT,
  `question` varchar(255) NOT NULL,
  `event_id` int(11) NOT NULL,
  PRIMARY KEY (`poll_id`),
  KEY `fk_polls_events` (`event_id`),
  CONSTRAINT `fk_polls_events` FOREIGN KEY (`event_id`) REFERENCES `events` (`event_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------
-- Table structure for poll_options
-- ----------------------------
DROP TABLE IF EXISTS `poll_options`;
CREATE TABLE `poll_options` (
  `poll_option_id` int(11) NOT NULL AUTO_INCREMENT,
  `option_text` varchar(255) NOT NULL,
  `vote_count` int(11) NOT NULL DEFAULT 0,
  `poll_id` int(11) NOT NULL,
  PRIMARY KEY (`poll_option_id`),
  KEY `fk_poll_options_poll` (`poll_id`),
  CONSTRAINT `fk_poll_options_poll` FOREIGN KEY (`poll_id`) REFERENCES `polls` (`poll_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------
-- Table structure for announcements
-- ----------------------------
DROP TABLE IF EXISTS `announcements`;
CREATE TABLE `announcements` (
  `announcement_id` int(11) NOT NULL AUTO_INCREMENT,
  `content` text NOT NULL,
  `event_id` int(11) NOT NULL,
  PRIMARY KEY (`announcement_id`),
  KEY `fk_announcements_events` (`event_id`),
  CONSTRAINT `fk_announcements_events` FOREIGN KEY (`event_id`) REFERENCES `events` (`event_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------
-- Table structure for notifications
-- ----------------------------
DROP TABLE IF EXISTS `notifications`;
CREATE TABLE `notifications` (
  `notification_id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) NOT NULL,
  `actor_id` int(11) NOT NULL,
  `type` varchar(50) NOT NULL,
  `reference_id` int(11) NOT NULL,
  `is_read` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`notification_id`),
  KEY `fk_notif_users` (`user_id`),
  KEY `fk_notif_actors` (`actor_id`),
  KEY `fk_notif_ref` (`reference_id`),
  CONSTRAINT `fk_notif_users` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_notif_actors` FOREIGN KEY (`actor_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_notif_ref` FOREIGN KEY (`reference_id`) REFERENCES `posts` (`post_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


-- ----------------------------
-- Table structure for documents
-- ----------------------------
DROP TABLE IF EXISTS `documents`;
CREATE TABLE `documents` (
  `document_id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `type` varchar(50) NOT NULL COMMENT 'pdf, doc, docx, xls, xlsx, ppt, pptx, image, txt, zip',
  `file_url` text NOT NULL,
  `uploaded_at` datetime NOT NULL DEFAULT current_timestamp(),
  `user_id` int(11) NOT NULL,
  PRIMARY KEY (`document_id`),
  KEY `fk_documents_users` (`user_id`),
  CONSTRAINT `fk_documents_users` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------
-- Initial Data Seeding
-- ----------------------------
-- Roles
INSERT INTO `roles` (`role_id`, `name`, `level`) VALUES 
(1, 'admin', 100),
(2, 'sci', 75),
(3, 'family', 50),
(4, 'guest', 25),
(5, 'demo', 0);

-- Users (Password is 'root' for all test users)
INSERT INTO `users` (`user_id`,`firstname`,`lastname`,`email`,`password`,`role_id`) VALUES
(1, 'Gaël', 'Admin', 'gael@admin.com', '$argon2id$v=19$m=65536,t=3,p=1$kvxf0UrpIr7Kcdy84s2rgQ$J+G4ALebl2RQ1UHZg8oB8mLY55Onht4QztWIHTEva/Y', 1),
(2, 'Alice', 'Scientist', 'alice@sci.com', '$argon2id$v=19$m=65536,t=3,p=1$kvxf0UrpIr7Kcdy84s2rgQ$J+G4ALebl2RQ1UHZg8oB8mLY55Onht4QztWIHTEva/Y', 2),
(3, 'Bob', 'Family', 'bob@family.com', '$argon2id$v=19$m=65536,t=3,p=1$kvxf0UrpIr7Kcdy84s2rgQ$J+G4ALebl2RQ1UHZg8oB8mLY55Onht4QztWIHTEva/Y', 3);

-- Posts
INSERT INTO `posts` (`post_id`, `title`, `content`, `user_id`, `uploaded_at`, `parent_id`) VALUES
(1, 'Bienvenue sur Chouiperie', 'Ceci est le premier post de bienvenue sur la plateforme Antigravity !', 1, NOW(), NULL),
(2, 'Discussion Scientifique', 'Parlons des dernières avancées en propulsion.', 2, NOW(), NULL),
(3, 'Re: Discussion Scientifique', 'Très intéressant, avez-vous vu le dernier papier ?', 3, NOW(), 2);

INSERT INTO `posts` (`title`,`content`, `user_id`, `uploaded_at`) VALUES 
('Découverte du domaine', 'J''ai adoré la visite hier, c''était magnifique. Les jardins sont superbes.', 1, DATE_SUB(NOW(), INTERVAL 1 DAY)),
('Question sur les horaires', 'Est-ce que le domaine est ouvert le dimanche prochain ?', 1, DATE_SUB(NOW(), INTERVAL 2 DAY)),
('Photo du lac', 'Je vais poster des photos du lac bientôt.', 1, DATE_SUB(NOW(), INTERVAL 3 DAY)),
('Recette locale', 'Quelqu''un a la recette du gâteau servi au café ?', 1, DATE_SUB(NOW(), INTERVAL 4 DAY)),
('Objets trouvés', 'J''ai perdu mes clés près de l''entrée, si quelqu''un les trouve...', 1, DATE_SUB(NOW(), INTERVAL 5 DAY)),
('Événement à venir', 'N''oubliez pas le concert de samedi soir !', 1, DATE_SUB(NOW(), INTERVAL 6 DAY));

-- Replies
INSERT INTO `posts` (`title`, `content`, `user_id`, `uploaded_at`, `parent_id`) VALUES
('Re: Découverte du domaine', 'Merci ! Nous faisons de notre mieux pour l''entretien.', 2, DATE_ADD(DATE_SUB(NOW(), INTERVAL 1 DAY), INTERVAL 1 HOUR), (SELECT post_id FROM (SELECT post_id FROM `posts` WHERE title = 'Découverte du domaine' LIMIT 1) as p)),
('Re: Découverte du domaine', 'C''est vrai que les rosiers sont magnifiques en ce moment.', 3, DATE_ADD(DATE_SUB(NOW(), INTERVAL 1 DAY), INTERVAL 2 HOUR), (SELECT post_id FROM (SELECT post_id FROM `posts` WHERE title = 'Découverte du domaine' LIMIT 1) as p)),
('Re: Question sur les horaires', 'Oui, nous sommes ouverts de 10h à 18h.', 2, DATE_ADD(DATE_SUB(NOW(), INTERVAL 2 DAY), INTERVAL 1 HOUR), (SELECT post_id FROM (SELECT post_id FROM `posts` WHERE title = 'Question sur les horaires' LIMIT 1) as p)),
('Re: Photo du lac', 'Hâte de voir ça !', 3, DATE_ADD(DATE_SUB(NOW(), INTERVAL 3 DAY), INTERVAL 30 MINUTE), (SELECT post_id FROM (SELECT post_id FROM `posts` WHERE title = 'Photo du lac' LIMIT 1) as p)),
('Re: Recette locale', 'Je crois que c''est une recette secrète de la grand-mère !', 2, DATE_ADD(DATE_SUB(NOW(), INTERVAL 4 DAY), INTERVAL 2 HOUR), (SELECT post_id FROM (SELECT post_id FROM `posts` WHERE title = 'Recette locale' LIMIT 1) as p)),
('Re: Événement à venir', 'Je serai là avec toute la famille.', 3, DATE_ADD(DATE_SUB(NOW(), INTERVAL 6 DAY), INTERVAL 5 HOUR), (SELECT post_id FROM (SELECT post_id FROM `posts` WHERE title = 'Événement à venir' LIMIT 1) as p));

-- ----------------------------
-- Table structure for post_reactions
-- ----------------------------
DROP TABLE IF EXISTS `post_reactions`;
CREATE TABLE `post_reactions` (
    `user_id` INT NOT NULL,
    `post_id` INT NOT NULL,
    `reaction` VARCHAR(10) NOT NULL,
    PRIMARY KEY (`user_id`, `post_id`),
    CONSTRAINT `fk_postreactions_users` FOREIGN KEY (`user_id`) REFERENCES `users`(`user_id`) ON DELETE CASCADE,
    CONSTRAINT `fk_postreactions_posts` FOREIGN KEY (`post_id`) REFERENCES `posts`(`post_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Documents
INSERT INTO `documents` (`title`, `type`, `file_url`, `uploaded_at`, `user_id`) VALUES
('Rapport_Annuel_2025.pdf', 'pdf', 'uploads/docs/Rapport_Annuel_2025.pdf', DATE_SUB(NOW(), INTERVAL 10 DAY), 1),
('Compte_Rendu_Reunion_Janvier.docx', 'docx', 'uploads/docs/CR_Janvier.docx', DATE_SUB(NOW(), INTERVAL 5 DAY), 2),
('Budget_Previsionnel_2026.xlsx', 'xlsx', 'uploads/docs/Budget_2026.xlsx', DATE_SUB(NOW(), INTERVAL 2 DAY), 1),
('Plan_Architecte_Vandieres.jpg', 'image', 'uploads/docs/Plan_Vandieres.jpg', DATE_SUB(NOW(), INTERVAL 15 DAY), 1),
('Presentation_Projet_Renovation.pptx', 'pptx', 'uploads/docs/Projet_Renovation.pptx', DATE_SUB(NOW(), INTERVAL 8 DAY), 2),
('Notes_Personnelles.txt', 'txt', 'uploads/docs/notes.txt', NOW(), 3),
('Archives_Photos_2024.zip', 'zip', 'uploads/docs/archives_2024.zip', DATE_SUB(NOW(), INTERVAL 20 DAY), 1),
('Ancien_Contrat_Assurance.doc', 'doc', 'uploads/docs/old_contract.doc', DATE_SUB(NOW(), INTERVAL 100 DAY), 1);


-- More Replies for testing
INSERT INTO `posts` (`title`, `content`, `user_id`, `uploaded_at`, `parent_id`) VALUES
('Re: Bienvenue sur Chouiperie', 'Merci pour cet accueil !', 2, DATE_ADD(NOW(), INTERVAL 10 MINUTE), 1),
('Re: Bienvenue sur Chouiperie', 'Hâte de voir la suite.', 3, DATE_ADD(NOW(), INTERVAL 20 MINUTE), 1),
('Re: Bienvenue sur Chouiperie', 'Bravo pour le lancement.', 2, DATE_ADD(NOW(), INTERVAL 30 MINUTE), 1),
('Re: Discussion Scientifique', 'Effectivement, la propulsion ionique progresse.', 3, DATE_ADD(NOW(), INTERVAL 1 DAY), 2),
('Re: Discussion Scientifique', 'Je peux partager des sources ?', 1, DATE_ADD(NOW(), INTERVAL 1 DAY), 2);

-- Reactions & Likes
-- Post 1 (Bienvenue): Liked by 2, 3. Reacted by 2 (heart), 3 (laugh)
INSERT INTO `post_likes` (`user_id`, `post_id`) VALUES (2, 1), (3, 1);
INSERT INTO `post_reactions` (`user_id`, `post_id`, `reaction`) VALUES (2, 1, '❤️'), (3, 1, '😂');

-- Post 2 (Science): Liked by 1. Reacted by 1 (bulb/like)
INSERT INTO `post_likes` (`user_id`, `post_id`) VALUES (1, 2);
INSERT INTO `post_reactions` (`user_id`, `post_id`, `reaction`) VALUES (1, 2, '👍');

-- Post 'Découverte du domaine' (ID unknown, using subquery if inserting directly or assuming ID based on order)
-- Since we are in the SQL block string, we can't easily use variables across inserts unless we use SELECT inside VALUES.
-- Let's add reactions to the 'Découverte' post using subquery for ID.
INSERT INTO `post_likes` (`user_id`, `post_id`) SELECT 2, post_id FROM `posts` WHERE title = 'Découverte du domaine' LIMIT 1;
INSERT INTO `post_reactions` (`user_id`, `post_id`, `reaction`) SELECT 2, post_id, '🤩' FROM `posts` WHERE title = 'Découverte du domaine' LIMIT 1;
INSERT INTO `post_reactions` (`user_id`, `post_id`, `reaction`) SELECT 3, post_id, '❤️' FROM `posts` WHERE title = 'Découverte du domaine' LIMIT 1;


-- Restored Images from Filesystem
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2024/08/vandieres-drone-1.jpg', 'vandieres-drone-1.jpg', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2024/08/vandieres-drone-2.jpg', 'vandieres-drone-2.jpg', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2024/08/vortan.png', 'vortan.png', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2024/09/rhino.jpg', 'rhino.jpg', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2024/09/shipView.png', 'shipView.png', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2024/09/technoView.png', 'technoView.png', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2024/10/impala.jpg', 'impala.jpg', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2024/10/industryBuildingView.png', 'industryBuildingView.png', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2024/10/industryGlobalView.png', 'industryGlobalView.png', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2024/10/italy.jpg', 'italy.jpg', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2024/10/luminar.png', 'luminar.png', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2024/11/dashboard-bg.png', 'dashboard-bg.png', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2024/11/dog-b.jpg', 'dog-b.jpg', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2024/11/dog.jpg', 'dog.jpg', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2024/11/economicGlobalView.png', 'economicGlobalView.png', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2024/11/ferrite.png', 'ferrite.png', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2024/11/ic.png', 'ic.png', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2024/12/agricolGlobalView.png', 'agricolGlobalView.png', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2024/12/background.png', 'background.png', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2024/12/cat.jpg', 'cat.jpg', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2024/12/cerisier.jpg', 'cerisier.jpg', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2025/12/1766696386794-769331766.jpeg', '1766696386794-769331766.jpeg', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2025/12/1766696386796-151576957.png', '1766696386796-151576957.png', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2026/1/1768398737013-270814159.jpg', '1768398737013-270814159.jpg', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2026/1/1768398737037-385448981.png', '1768398737037-385448981.png', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2026/1/1768875157082-573799024.jpg', '1768875157082-573799024.jpg', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2026/1/1768875157114-122615699.jpeg', '1768875157114-122615699.jpeg', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2026/1/1768875240126-594265709.jpg', '1768875240126-594265709.jpg', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2026/1/1768875240195-483125089.jpeg', '1768875240195-483125089.jpeg', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2026/1/1768875482814-111075648.jpg', '1768875482814-111075648.jpg', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2026/1/1768875482870-154714875.jpeg', '1768875482870-154714875.jpeg', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2026/1/1768875564014-1638202.jpg', '1768875564014-1638202.jpg', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2026/1/1768875564053-641251864.jpeg', '1768875564053-641251864.jpeg', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2026/1/1768877200986-151087952.png', '1768877200986-151087952.png', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2026/1/1768877200993-580793635.png', '1768877200993-580793635.png', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2026/1/1768878568940-880007306.png', '1768878568940-880007306.png', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/2026/1/1768878568958-92096971.png', '1768878568958-92096971.png', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/docs/docs-1769007050639-capture_d___cran_2024_07_01_181408.png', 'docs-1769007050639-capture_d___cran_2024_07_01_181408.png', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/docs/Plan_Vandieres.jpg', 'Plan_Vandieres.jpg', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/profiles/profiles-1769037907448-efrei.webp', 'profiles-1769037907448-efrei.webp', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/profiles/profiles-1769038131792-efrei.webp', 'profiles-1769038131792-efrei.webp', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/profiles/profiles-1769038668236-cropped_1769038668216.webp', 'profiles-1769038668236-cropped_1769038668216.webp', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/profiles/profiles-1769038722084-cropped_1769038722033.webp', 'profiles-1769038722084-cropped_1769038722033.webp', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/profiles/profiles-1769038791325-cropped_1769038791292.webp', 'profiles-1769038791325-cropped_1769038791292.webp', NOW(), 1);
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES ('uploads/profiles/profiles-1769091800539-cropped_1769091800480.webp', 'profiles-1769091800539-cropped_1769091800480.webp', NOW(), 1);

-- Post 1 Images (>5)
INSERT INTO images (image_url, description, user_id, uploaded_at, post_id) VALUES ('https://picsum.photos/id/1060/800/600', 'Image Test 10', 1, NOW(), 1);
INSERT INTO images (image_url, description, user_id, uploaded_at, post_id) VALUES ('https://picsum.photos/id/1061/800/600', 'Image Test 11', 1, NOW(), 1);
INSERT INTO images (image_url, description, user_id, uploaded_at, post_id) VALUES ('https://picsum.photos/id/1062/800/600', 'Image Test 12', 1, NOW(), 1);
INSERT INTO images (image_url, description, user_id, uploaded_at, post_id) VALUES ('https://picsum.photos/id/1063/800/600', 'Image Test 13', 1, NOW(), 1);
INSERT INTO images (image_url, description, user_id, uploaded_at, post_id) VALUES ('https://picsum.photos/id/1064/800/600', 'Image Test 14', 1, NOW(), 1);
INSERT INTO images (image_url, description, user_id, uploaded_at, post_id) VALUES ('https://picsum.photos/id/1065/800/600', 'Image Test 15', 1, NOW(), 1);

-- Post 'Photo du lac' Images (3)
INSERT INTO images (image_url, description, user_id, uploaded_at, post_id) SELECT 'https://picsum.photos/id/1020/800/600', 'Lac 1', 1, NOW(), post_id FROM posts WHERE title = 'Photo du lac';
INSERT INTO images (image_url, description, user_id, uploaded_at, post_id) SELECT 'https://picsum.photos/id/1021/800/600', 'Lac 2', 1, NOW(), post_id FROM posts WHERE title = 'Photo du lac';
INSERT INTO images (image_url, description, user_id, uploaded_at, post_id) SELECT 'https://picsum.photos/id/1022/800/600', 'Lac 3', 1, NOW(), post_id FROM posts WHERE title = 'Photo du lac';

-- Random Images linked to recent posts
INSERT INTO images (image_url, description, user_id, uploaded_at, post_id) SELECT 'https://picsum.photos/id/1031/800/600', 'Random 0', 1, NOW(), post_id FROM posts WHERE title = 'Découverte du domaine';
INSERT INTO images (image_url, description, user_id, uploaded_at, post_id) SELECT 'https://picsum.photos/id/1032/800/600', 'Random 1', 1, NOW(), post_id FROM posts WHERE title = 'Découverte du domaine';
INSERT INTO images (image_url, description, user_id, uploaded_at, post_id) SELECT 'https://picsum.photos/id/1033/800/600', 'Random 2', 1, NOW(), post_id FROM posts WHERE title = 'Découverte du domaine';
INSERT INTO images (image_url, description, user_id, uploaded_at, post_id) SELECT 'https://picsum.photos/id/1035/800/600', 'Random 3', 1, NOW(), post_id FROM posts WHERE title = 'Découverte du domaine';
INSERT INTO images (image_url, description, user_id, uploaded_at, post_id) SELECT 'https://picsum.photos/id/1036/800/600', 'Random 4', 1, NOW(), post_id FROM posts WHERE title = 'Découverte du domaine';

SET FOREIGN_KEY_CHECKS = 1;
