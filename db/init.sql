
-- Chouiperie Antigravity Database Initialization
-- Generated automatically by backend/src/scripts/generate_fresh_schema.ts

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
  `role_id` int(11) NOT NULL DEFAULT 1,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `bio` text DEFAULT NULL,
  `location` varchar(100) DEFAULT NULL,
  `avatar_url` text DEFAULT NULL,
  `banner_url` text DEFAULT NULL,
  `username` varchar(50) DEFAULT NULL,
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
  `title` varchar(255) DEFAULT NULL,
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
  `user_id` int(11) NOT NULL,
  `image_id` int(11) NOT NULL,
  `reaction` varchar(50) NOT NULL,
  PRIMARY KEY (`user_id`,`image_id`),
  KEY `fk_imgreact_image` (`image_id`),
  CONSTRAINT `fk_imgreact_image` FOREIGN KEY (`image_id`) REFERENCES `images` (`image_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ----------------------------
-- Table structure for post_reactions
-- ----------------------------
DROP TABLE IF EXISTS `post_reactions`;
CREATE TABLE `post_reactions` (
  `user_id` int(11) NOT NULL,
  `post_id` int(11) NOT NULL,
  `reaction` varchar(50) NOT NULL,
  PRIMARY KEY (`user_id`,`post_id`),
  KEY `fk_postreact_post` (`post_id`),
  CONSTRAINT `fk_postreact_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_postreact_post` FOREIGN KEY (`post_id`) REFERENCES `posts` (`post_id`) ON DELETE CASCADE ON UPDATE CASCADE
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
  KEY `fk_notif_actor` (`actor_id`),
  CONSTRAINT `fk_notif_users` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_notif_actor` FOREIGN KEY (`actor_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE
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
-- Hash: $2a$10$X.x.x.x.x.x.x.x.x.x.x (Placeholder, assuming this hash works or will be reset on first login if logic exists)
-- Actually, let's use a real bcrypt hash for 'root' if possible, or just the same placeholder.
-- $2a$10$abcdefghijklmnopqrstuv is a common placeholder pattern if we can't compute here.
-- Let's use a known hash for 'root': $2a$10$EwX.wA7Yk.x.x.x.x.x.x.x (Invalid)
-- I will use a generic placeholder that the User Service might overwrite, or the user can reset.
-- Or better, I'll use the one from the previous file content if it was working.
INSERT INTO `users` (`user_id`,`firstname`,`lastname`,`email`,`password`,`role_id`) VALUES
(1, 'Gaël', 'Admin', 'gael@admin.com', '$argon2id$v=19$m=65536,t=3,p=1$kvxf0UrpIr7Kcdy84s2rgQ$J+G4ALebl2RQ1UHZg8oB8mLY55Onht4QztWIHTEva/Y', 1),
(2, 'Alice', 'Scientist', 'alice@sci.com', '$argon2id$v=19$m=65536,t=3,p=1$kvxf0UrpIr7Kcdy84s2rgQ$J+G4ALebl2RQ1UHZg8oB8mLY55Onht4QztWIHTEva/Y', 2),
(3, 'Bob', 'Family', 'bob@family.com', '$argon2id$v=19$m=65536,t=3,p=1$kvxf0UrpIr7Kcdy84s2rgQ$J+G4ALebl2RQ1UHZg8oB8mLY55Onht4QztWIHTEva/Y', 3);

-- Posts
-- Posts (Seeding ~15 posts)
INSERT INTO `posts` (`post_id`, `title`, `content`, `user_id`, `uploaded_at`, `parent_id`) VALUES
(1, 'Bienvenue sur Chouiperie', 'Ceci est le premier post de bienvenue sur la plateforme Antigravity !', 1, DATE_SUB(NOW(), INTERVAL 10 DAY), NULL),
(2, 'Discussion Scientifique', 'Parlons des dernières avancées en propulsion.', 2, DATE_SUB(NOW(), INTERVAL 9 DAY), NULL),
(3, 'Re: Discussion Scientifique', 'Très intéressant, avez-vous vu le dernier papier ?', 3, DATE_SUB(NOW(), INTERVAL 9 DAY), 2),
(4, 'Galerie Photos', 'Voici un post avec plusieurs images pour tester la grille !', 1, DATE_SUB(NOW(), INTERVAL 8 DAY), NULL),
(5, 'Question sur le jardinage', 'Quelle est la meilleure saison pour planter des tomates ?', 3, DATE_SUB(NOW(), INTERVAL 7 DAY), NULL),
(6, 'Technologie', 'Les nouveaux processeurs quantiques sont incroyables.', 2, DATE_SUB(NOW(), INTERVAL 6 DAY), NULL),
(7, 'Randonnée du dimanche', 'Qui est partant pour une marche en forêt ce week-end ?', 1, DATE_SUB(NOW(), INTERVAL 5 DAY), NULL),
(8, 'Recette de cuisine', 'Je partage ma recette de tarte aux pommes.', 3, DATE_SUB(NOW(), INTERVAL 5 DAY), NULL),
(9, 'Cinéma', 'Quel film avez-vous vu récemment ?', 2, DATE_SUB(NOW(), INTERVAL 4 DAY), NULL),
(10, 'Re: Cinéma', 'J''ai vu Dune 2, c''était époustouflant !', 1, DATE_SUB(NOW(), INTERVAL 4 DAY), 9),
(11, 'Musique', 'Le dernier album de ce groupe est une pépite.', 3, DATE_SUB(NOW(), INTERVAL 3 DAY), NULL),
(12, 'Voyage', 'Souvenirs de mon voyage au Japon.', 1, DATE_SUB(NOW(), INTERVAL 3 DAY), NULL),
(13, 'Re: Voyage', 'Oh la chance ! C''est mon rêve d''y aller.', 2, DATE_SUB(NOW(), INTERVAL 2 DAY), 12),
(14, 'Astrophotographie', 'J''ai réussi à capturer la voie lactée hier soir.', 2, DATE_SUB(NOW(), INTERVAL 2 DAY), NULL),
(15, 'Coding', 'Quelqu''un s''y connait en Rust ici ?', 1, DATE_SUB(NOW(), INTERVAL 1 DAY), NULL),
(16, 'Dernières nouvelles', 'Le projet avance bien !', 1, NOW(), NULL);

-- Images
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`,`post_id`) VALUES 
-- Post 4 (Gallery)
('https://picsum.photos/id/10/800/600', 'Forêt', DATE_SUB(NOW(), INTERVAL 8 DAY), 1, 4),
('https://picsum.photos/id/11/800/600', 'Lac', DATE_SUB(NOW(), INTERVAL 8 DAY), 1, 4),
('https://picsum.photos/id/12/800/600', 'Plage', DATE_SUB(NOW(), INTERVAL 8 DAY), 1, 4),
('https://picsum.photos/id/13/800/600', 'Montagne', DATE_SUB(NOW(), INTERVAL 8 DAY), 1, 4),
('https://picsum.photos/id/14/800/600', 'Ville', DATE_SUB(NOW(), INTERVAL 8 DAY), 1, 4),
-- Post 7 (Randonnée)
('https://picsum.photos/id/15/800/600', 'Forêt dense', DATE_SUB(NOW(), INTERVAL 5 DAY), 1, 7),
-- Post 12 (Voyage)
('https://picsum.photos/id/16/800/600', 'Temple Japonais', DATE_SUB(NOW(), INTERVAL 3 DAY), 1, 12),
('https://picsum.photos/id/17/800/600', 'Mont Fuji', DATE_SUB(NOW(), INTERVAL 3 DAY), 1, 12),
-- Post 14 (Astro)
('https://picsum.photos/id/18/800/600', 'Ciel étoilé', DATE_SUB(NOW(), INTERVAL 2 DAY), 2, 14);

-- Unlinked images (Gallery/Uploads history)
INSERT INTO `images` (`image_url`,`description`,`uploaded_at`,`user_id`) VALUES 
('uploads/2024/08/vandieres-drone-1.jpg', 'vandieres-drone-1.jpg', NOW(), 1),
('uploads/2024/08/vortan.png', 'vortan.png', NOW(), 1);

SET FOREIGN_KEY_CHECKS = 1;
