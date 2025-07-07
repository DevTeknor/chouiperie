SET NAMES utf8mb4;
SET character_set_client = utf8mb4;
SET character_set_connection = utf8mb4;
SET character_set_results = utf8mb4;
SET character_set_server = utf8mb4;

DROP DATABASE IF EXISTS chouiperie_db;
CREATE DATABASE IF NOT EXISTS chouiperie_db;
USE chouiperie_db;

CREATE TABLE images_tags(
   images_tag_id INT AUTO_INCREMENT,
   name VARCHAR(50) NOT NULL,
   PRIMARY KEY(images_tag_id),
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
   PRIMARY KEY(post_id),
   FOREIGN KEY(user_id) REFERENCES users(user_id)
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
   description VARCHAR(1000),
   uploaded_at DATETIME NOT NULL,
   user_id INT NOT NULL,
   PRIMARY KEY(image_id),
   -- UNIQUE(image_url),
   FOREIGN KEY(user_id) REFERENCES users(user_id)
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

CREATE TABLE tag(
   image_id INT,
   images_tag_id INT,
   PRIMARY KEY(image_id, images_tag_id),
   FOREIGN KEY(image_id) REFERENCES images(image_id),
   FOREIGN KEY(images_tag_id) REFERENCES images_tags(images_tag_id)
);


INSERT INTO roles (name, level) VALUES
('admin', 100), ('sci', 75), ('family', 50), ('guest', 25);

INSERT INTO users (firstname, lastname, email, password, role_id) VALUES
('John', 'Doe', 'john.doe@gmail.com', '$2b$10$Di0eqdvPbXdhTJEXdY41YO3bdNr/pzuaAZnZ2ZCaJC5lQRcMIXaIu', 2),
('Joanna', 'Doe', 'joanna.doe@gmail.com', '$2b$10$Di0eqdvPbXdhTJEXdY41YO3bdNr/pzuaAZnZ2ZCaJC5lQRcMIXaIu', 3),
('Gaël', 'Chouipe-Bréus', 'gaelchouipebreus@gmail.com', '$2b$10$Di0eqdvPbXdhTJEXdY41YO3bdNr/pzuaAZnZ2ZCaJC5lQRcMIXaIu', 1);

INSERT INTO images (image_url, description, uploaded_at, user_id) VALUES
('http://localhost:5000/uploads/images/vandieres-drone-1.jpg', 'Image 1 description', '2025-06-20 12:00:00', 1),
('http://localhost:5000/uploads/images/vandieres-drone-2.jpg', 'Image 2 description', '2025-06-19 12:00:00', 2),
('http://localhost:5000/uploads/images/cerisier.jpg', 'Image 3 description', '2025-06-22 12:00:00', 3),('http://localhost:5000/uploads/images/vandieres-drone-1.jpg', 'Image 1 description', '2025-06-18 12:00:00', 1),
('http://localhost:5000/uploads/images/vandieres-drone-2.jpg', 'Image 2 description', '2025-06-16 12:00:00', 2),
('http://localhost:5000/uploads/images/cerisier.jpg', 'Image 3 description', '2025-06-22 12:00:00', 3),('http://localhost:5000/uploads/images/vandieres-drone-1.jpg', 'Image 1 description', '2025-06-15 12:00:00', 1),
('http://localhost:5000/uploads/images/vandieres-drone-2.jpg', 'Image 2 description', '2025-06-14 12:00:00', 2),
('http://localhost:5000/uploads/images/cerisier.jpg', 'Image 3 description', '2025-06-10 12:00:00', 3),('http://localhost:5000/uploads/images/vandieres-drone-1.jpg', 'Image 1 description', '2025-06-05 12:00:00', 1),
('http://localhost:5000/uploads/images/vandieres-drone-2.jpg', 'Image 2 description', '2025-06-04 12:00:00', 2),
('http://localhost:5000/uploads/images/cerisier.jpg', 'Image 3 description', '2025-06-01 12:00:00', 3);

INSERT INTO ag_reports (name, file_url, uploaded_at, user_id) VALUES
('rapport_ag_2025', 'http://localhost:5000/uploads/ag/rapport_ag_2025.pdf', '2025-06-20', 1),
('rapport_ag_2024', 'http://localhost:5000/uploads/ag/rapport_ag_2024.pdf', '2024-06-21', 2),
('rapport_ag_2023', 'http://localhost:5000/uploads/ag/rapport_ag_2023.pdf', '2023-06-22', 3),
('rapport_ag_2022', 'http://localhost:5000/uploads/ag/rapport_ag_2022.pdf', '2022-06-21', 2),
('rapport_ag_2021', 'http://localhost:5000/uploads/ag/rapport_ag_2021.pdf', '2021-06-22', 3);

INSERT INTO posts (title, content, uploaded_at, user_id) VALUES
('Lorem Ipsum', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur. Lorem Ipsum Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.', '2025-06-20 12:00:00', 3),
('Dolor Sit Amet', 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur. Dolor Sit Amet Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium', '2025-06-21 12:00:00', 2), 
('Consectetur Adipiscing', 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Consectetur Adipiscing Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua', '2025-06-22 12:00:00', 1),('Lorem Ipsum', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur. Lorem Ipsum Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium. Nemo enim ipsam voluptatem.', '2025-06-20 12:00:00', 3),
('Dolor Sit Amet', 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur. Dolor Sit Amet Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.', '2025-06-21 12:00:00', 2), 
('Consectetur Adipiscing', 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Consectetur Adipiscing Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.', '2025-06-22 12:00:00', 1);