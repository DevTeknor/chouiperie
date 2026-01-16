SET NAMES utf8mb4;
SET character_set_client = utf8mb4;
SET character_set_connection = utf8mb4;
SET character_set_results = utf8mb4;
SET character_set_server = utf8mb4;

DROP DATABASE IF EXISTS antigravity_chouiperie_db;
CREATE DATABASE IF NOT EXISTS antigravity_chouiperie_db;
USE antigravity_chouiperie_db;

CREATE TABLE tags(
   tag_id INT AUTO_INCREMENT,
   name VARCHAR(50) NOT NULL,
   PRIMARY KEY(tag_id),
   UNIQUE(name)
);

CREATE TABLE roles(
   role_id INT AUTO_INCREMENT,
   name VARCHAR(50) NOT NULL UNIQUE,
   level INT NOT NULL,
   PRIMARY KEY(role_id)
);

CREATE TABLE users(
   user_id INT AUTO_INCREMENT,
   firstname VARCHAR(50),
   lastname VARCHAR(50),
   email VARCHAR(200) NOT NULL,
   password VARCHAR(100),
   role_id INT NOT NULL,
   PRIMARY KEY(user_id),
   FOREIGN KEY(role_id) REFERENCES roles(role_id)
);

CREATE TABLE posts(
   post_id INT AUTO_INCREMENT,
   title VARCHAR(50) NOT NULL,
   content TEXT NOT NULL,
   uploaded_at DATETIME NOT NULL,
   user_id INT NOT NULL,
   parent_id INT DEFAULT NULL,
   PRIMARY KEY(post_id),
   FOREIGN KEY(user_id) REFERENCES users(user_id),
   FOREIGN KEY(parent_id) REFERENCES posts(post_id) ON DELETE CASCADE
);

CREATE TABLE post_likes(
   user_id INT NOT NULL,
   post_id INT NOT NULL,
   created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
   PRIMARY KEY(user_id, post_id),
   FOREIGN KEY(user_id) REFERENCES users(user_id) ON DELETE CASCADE,
   FOREIGN KEY(post_id) REFERENCES posts(post_id) ON DELETE CASCADE
);

CREATE TABLE events(
   event_id INT AUTO_INCREMENT,
   title VARCHAR(50) NOT NULL,
   created_at DATE NOT NULL,
   expires_at DATE,
   visibility_level INT NOT NULL,
   edit_level INT NOT NULL,
   is_anonymous BOOLEAN NOT NULL,
   user_id INT NOT NULL,
   PRIMARY KEY(event_id),
   FOREIGN KEY(user_id) REFERENCES users(user_id)
);

CREATE TABLE ag_reports(
   report_id INT AUTO_INCREMENT,
   name VARCHAR(100) NOT NULL,
   file_url VARCHAR(1000) NOT NULL,
   uploaded_at DATE NOT NULL,
   user_id INT NOT NULL,
   PRIMARY KEY(report_id),
   FOREIGN KEY(user_id) REFERENCES users(user_id)
);

CREATE TABLE images(
   image_id INT AUTO_INCREMENT,
   image_url VARCHAR(1000) NOT NULL,
   post_id INT,
   description VARCHAR(1000),
   uploaded_at DATETIME NOT NULL,
   user_id INT NOT NULL,
   PRIMARY KEY(image_id),
   FOREIGN KEY(user_id) REFERENCES users(user_id),
   FOREIGN KEY(post_id) REFERENCES posts(post_id) ON DELETE SET NULL
);

CREATE TABLE polls(
   poll_id INT AUTO_INCREMENT,
   question VARCHAR(150) NOT NULL,
   event_id INT NOT NULL,
   PRIMARY KEY(poll_id),
   FOREIGN KEY(event_id) REFERENCES events(event_id)
);

CREATE TABLE announcements(
   announcement_id INT AUTO_INCREMENT,
   content TEXT NOT NULL,
   event_id INT NOT NULL,
   PRIMARY KEY(announcement_id),
   FOREIGN KEY(event_id) REFERENCES events(event_id)
);

CREATE TABLE poll_options(
   poll_option_id INT AUTO_INCREMENT,
   option_text VARCHAR(200) NOT NULL,
   vote_count INT NOT NULL,
   poll_id INT NOT NULL,
   PRIMARY KEY(poll_option_id),
   FOREIGN KEY(poll_id) REFERENCES polls(poll_id)
);

CREATE TABLE image_tags(
   image_id INT,
   tag_id INT,
   PRIMARY KEY(image_id, tag_id),
   FOREIGN KEY(image_id) REFERENCES images(image_id),
   FOREIGN KEY(tag_id) REFERENCES tags(tag_id)
);

-- SEED DATA --

-- Roles
INSERT INTO roles (name, level) VALUES
('admin', 100), ('sci', 75), ('family', 50), ('guest', 25), ('demo', 0);

-- Users (Password is 'password' hashed with bcrypt for example, using existing hash from original file for simplicity)
-- Or using the hash provided in previous file: '$2b$10$Di0eqdvPbXdhTJEXdY41YO3bdNr/pzuaAZnZ2ZCaJC5lQRcMIXaIu'
INSERT INTO users (firstname, lastname, email, password, role_id) VALUES
('Gaël', 'Admin', 'gael@admin.com', '$2b$10$Di0eqdvPbXdhTJEXdY41YO3bdNr/pzuaAZnZ2ZCaJC5lQRcMIXaIu', 1),
('Jean', 'Dupont', 'jean.dupont@email.com', '$2b$10$Di0eqdvPbXdhTJEXdY41YO3bdNr/pzuaAZnZ2ZCaJC5lQRcMIXaIu', 3),
('Marie', 'Curie', 'marie.curie@sci.com', '$2b$10$Di0eqdvPbXdhTJEXdY41YO3bdNr/pzuaAZnZ2ZCaJC5lQRcMIXaIu', 2),
('Thomas', 'Pesquet', 'thomas.pesquet@space.com', '$2b$10$Di0eqdvPbXdhTJEXdY41YO3bdNr/pzuaAZnZ2ZCaJC5lQRcMIXaIu', 3),
('Demo', 'User', 'demo@user.com', '$2b$10$Di0eqdvPbXdhTJEXdY41YO3bdNr/pzuaAZnZ2ZCaJC5lQRcMIXaIu', 5);

-- Posts (Root)
INSERT INTO posts (post_id, title, content, uploaded_at, user_id, parent_id) VALUES
(1, 'Bienvenue sur la Chouiperie !', 'Ceci est le premier post du nouveau forum. N''hésitez pas à partager vos photos et nouvelles !', '2026-01-01 10:00:00', 1, NULL),
(2, 'Retour de vacances', 'Nous avons passé une semaine incroyable en Italie. Les photos arrivent bientôt dans la galerie.', '2026-01-02 14:30:00', 2, NULL),
(3, 'Question sur le potager', 'Est-ce que quelqu''un sait quand planter les tomates cette année ? Il fait encore un peu froid non ?', '2026-01-03 09:15:00', 3, NULL),
(4, 'Lorem Ipsum', 'Test de contenu long pour voir la mise en page... Lorem ipsum dolor sit amet, consectetur adipiscing elit.', '2026-01-04 18:45:00', 4, NULL);

-- Replies (Threaded)
INSERT INTO posts (title, content, uploaded_at, user_id, parent_id) VALUES
('Réponse', 'Merci pour l''accueil ! Très content d''être ici.', '2026-01-01 10:05:00', 2, 1),
('Réponse', 'Hâte de voir les photos !', '2026-01-02 14:35:00', 3, 2),
('Réponse', 'Pour les tomates, attends les Saints de Glace en mai, c''est plus prudent.', '2026-01-03 10:00:00', 1, 3),
('Réponse', 'Je suis d''accord, j''ai perdu mes plants l''année dernière en plantant trop tôt.', '2026-01-03 10:30:00', 4, 3),
('Réponse', 'D''accord merci pour les conseils !', '2026-01-03 11:00:00', 3, 3); -- Reply to thread 3

-- Likes
INSERT INTO post_likes (user_id, post_id) VALUES
(2, 1), (3, 1), (4, 1), -- 3 likes on post 1
(1, 2), (3, 2),         -- 2 likes on post 2
(1, 3), (2, 3), (4, 3); -- 3 likes on post 3

INSERT INTO post_likes (user_id, post_id) VALUES
(3, 5), -- Like on reply 1
(1, 7); -- Like on reply 3

-- Images (Reusing existing structure but mapped to users/posts)
-- Assuming the files exist on disk from previous setup. If they don't exist, they will show as broken links but DB will be consistent.
INSERT INTO images (image_url, description, uploaded_at, user_id, post_id) VALUES
('http://localhost:5000/uploads/2024/10/italy.jpg', 'Paysage en Italie', '2026-01-02 14:30:00', 2, 2),
('http://localhost:5000/uploads/2024/12/cerisier.jpg', 'Cerisier pour le jardin', '2026-01-03 09:15:00', 3, 3);
INSERT INTO images (image_url, description, uploaded_at, user_id) VALUES
('http://localhost:5000/uploads/2024/08/vandieres-drone-1.jpg', 'Image récupérée (vandieres-drone-1.jpg)', '2025-12-10 10:36:55', 5),
('http://localhost:5000/uploads/2024/08/vandieres-drone-2.jpg', 'Image récupérée (vandieres-drone-2.jpg)', '2025-12-10 10:36:55', 4),
('http://localhost:5000/uploads/2024/08/vortan.png', 'Image récupérée (vortan.png)', '2025-12-10 10:36:55', 4),
('http://localhost:5000/uploads/2024/09/rhino.jpg', 'Image récupérée (rhino.jpg)', '2025-12-10 10:36:55', 5),
('http://localhost:5000/uploads/2024/09/shipView.png', 'Image récupérée (shipView.png)', '2025-12-10 10:36:55', 1),
('http://localhost:5000/uploads/2024/09/technoView.png', 'Image récupérée (technoView.png)', '2025-12-10 10:36:55', 5),
('http://localhost:5000/uploads/2024/10/impala.jpg', 'Image récupérée (impala.jpg)', '2025-12-10 10:36:55', 3),
('http://localhost:5000/uploads/2024/10/industryBuildingView.png', 'Image récupérée (industryBuildingView.png)', '2025-12-10 10:36:55', 5),
('http://localhost:5000/uploads/2024/10/industryGlobalView.png', 'Image récupérée (industryGlobalView.png)', '2025-12-10 10:36:55', 4),
('http://localhost:5000/uploads/2024/10/italy.jpg', 'Image récupérée (italy.jpg)', '2025-12-10 10:36:55', 1),
('http://localhost:5000/uploads/2024/10/luminar.png', 'Image récupérée (luminar.png)', '2025-12-10 10:36:55', 2),
('http://localhost:5000/uploads/2024/11/dashboard-bg.png', 'Image récupérée (dashboard-bg.png)', '2025-12-10 10:36:55', 3),
('http://localhost:5000/uploads/2024/11/dog-b.jpg', 'Image récupérée (dog-b.jpg)', '2025-12-10 10:36:55', 4),
('http://localhost:5000/uploads/2024/11/dog.jpg', 'Image récupérée (dog.jpg)', '2025-12-10 10:36:55', 1),
('http://localhost:5000/uploads/2024/11/economicGlobalView.png', 'Image récupérée (economicGlobalView.png)', '2025-12-10 10:36:55', 3),
('http://localhost:5000/uploads/2024/11/ferrite.png', 'Image récupérée (ferrite.png)', '2025-12-10 10:36:55', 1),
('http://localhost:5000/uploads/2024/11/ic.png', 'Image récupérée (ic.png)', '2025-12-10 10:36:55', 2),
('http://localhost:5000/uploads/2024/12/agricolGlobalView.png', 'Image récupérée (agricolGlobalView.png)', '2025-12-10 10:36:55', 3),
('http://localhost:5000/uploads/2024/12/background.png', 'Image récupérée (background.png)', '2025-12-10 10:36:55', 3),
('http://localhost:5000/uploads/2024/12/cat.jpg', 'Image récupérée (cat.jpg)', '2025-12-10 10:36:55', 5),
('http://localhost:5000/uploads/2024/12/cerisier.jpg', 'Image récupérée (cerisier.jpg)', '2025-12-10 10:36:55', 4),
('http://localhost:5000/uploads/2025/12/1766696386794-769331766.jpeg', 'Image récupérée (1766696386794-769331766.jpeg)', '2025-12-25 20:59:46', 3),
('http://localhost:5000/uploads/2025/12/1766696386796-151576957.png', 'Image récupérée (1766696386796-151576957.png)', '2025-12-25 20:59:46', 2),
('http://localhost:5000/uploads/2026/1/1768398737013-270814159.jpg', 'Image récupérée (1768398737013-270814159.jpg)', '2026-01-14 13:52:17', 2),
('http://localhost:5000/uploads/2026/1/1768398737037-385448981.png', 'Image récupérée (1768398737037-385448981.png)', '2026-01-14 13:52:17', 1);
