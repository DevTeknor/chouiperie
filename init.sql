DROP DATABASE IF EXISTS chouiperie_db;
CREATE DATABASE IF NOT EXISTS chouiperie_db;
USE chouiperie_db;

CREATE TABLE tags(
   tag_id INT AUTO_INCREMENT,
   name VARCHAR(50) NOT NULL,
   PRIMARY KEY(tag_id)
);

CREATE TABLE roles(
   role_id INT AUTO_INCREMENT,
   name VARCHAR(50) NOT NULL,
   PRIMARY KEY(role_id)
);

CREATE TABLE permissions(
   permission_id INT AUTO_INCREMENT,
   permission_label VARCHAR(50) NOT NULL,
   level INT NOT NULL,
   PRIMARY KEY(permission_id),
   UNIQUE(permission_label),
   UNIQUE(level)
);

CREATE TABLE users(
   user_id INT AUTO_INCREMENT,
   firstname VARCHAR(50) NOT NULL,
   lastname VARCHAR(50) NOT NULL,
   email VARCHAR(200) NOT NULL,
   password VARCHAR(100) NOT NULL,
   role_id INT NOT NULL,
   PRIMARY KEY(user_id),
   FOREIGN KEY(role_id) REFERENCES roles(role_id)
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
   report_date DATE NOT NULL,
   user_id INT NOT NULL,
   PRIMARY KEY(report_id),
   FOREIGN KEY(user_id) REFERENCES users(user_id)
);

CREATE TABLE images(
   image_id INT AUTO_INCREMENT,
   url VARCHAR(2000) NOT NULL,
   user_id INT NOT NULL,
   PRIMARY KEY(image_id),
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

CREATE TABLE tagger(
   image_id INT AUTO_INCREMENT,
   tag_id INT,
   PRIMARY KEY(image_id, tag_id),
   FOREIGN KEY(image_id) REFERENCES images(image_id),
   FOREIGN KEY(tag_id) REFERENCES tags(tag_id)
);

CREATE TABLE autoriser(
   role_id INT AUTO_INCREMENT,
   permission_id INT,
   PRIMARY KEY(role_id, permission_id),
   FOREIGN KEY(role_id) REFERENCES roles(role_id),
   FOREIGN KEY(permission_id) REFERENCES permissions(permission_id)
);

INSERT INTO permissions (permission_label, level) VALUES
('admin', 100), ('sci', 75), ('family', 50), ('guest', 25);

INSERT INTO roles (name) VALUES
('admin'), ('sci'), ('family'), ('guest');

INSERT INTO autoriser (role_id, permission_id) VALUES
(1, 1), -- admin
(2, 2), -- sci
(3, 3), -- family
(4, 4); -- guest

INSERT INTO users (firstname, lastname, email, password, role_id) VALUES
('John', 'Doe', 'john.doe@gmail.com', '$2b$10$Di0eqdvPbXdhTJEXdY41YO3bdNr/pzuaAZnZ2ZCaJC5lQRcMIXaIu', 2),
('Joanna', 'Doe', 'joanna.doe@gmail.com', '$2b$10$Di0eqdvPbXdhTJEXdY41YO3bdNr/pzuaAZnZ2ZCaJC5lQRcMIXaIu', 3),
('Gaël', 'Chouipe-Bréus', 'gaelchouipebreus@gmail.com', '$2b$10$Di0eqdvPbXdhTJEXdY41YO3bdNr/pzuaAZnZ2ZCaJC5lQRcMIXaIu', 1);