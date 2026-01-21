-- Create documents table
CREATE TABLE IF NOT EXISTS `documents` (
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

-- Seed data
INSERT INTO `documents` (`title`, `type`, `file_url`, `uploaded_at`, `user_id`) VALUES
('Rapport_Annuel_2025.pdf', 'pdf', 'uploads/docs/Rapport_Annuel_2025.pdf', DATE_SUB(NOW(), INTERVAL 10 DAY), 1),
('Compte_Rendu_Reunion_Janvier.docx', 'docx', 'uploads/docs/CR_Janvier.docx', DATE_SUB(NOW(), INTERVAL 5 DAY), 2),
('Budget_Previsionnel_2026.xlsx', 'xlsx', 'uploads/docs/Budget_2026.xlsx', DATE_SUB(NOW(), INTERVAL 2 DAY), 1),
('Plan_Architecte_Vandieres.jpg', 'image', 'uploads/docs/Plan_Vandieres.jpg', DATE_SUB(NOW(), INTERVAL 15 DAY), 1),
('Presentation_Projet_Renovation.pptx', 'pptx', 'uploads/docs/Projet_Renovation.pptx', DATE_SUB(NOW(), INTERVAL 8 DAY), 2),
('Notes_Personnelles.txt', 'txt', 'uploads/docs/notes.txt', NOW(), 3),
('Archives_Photos_2024.zip', 'zip', 'uploads/docs/archives_2024.zip', DATE_SUB(NOW(), INTERVAL 20 DAY), 1),
('Ancien_Contrat_Assurance.doc', 'doc', 'uploads/docs/old_contract.doc', DATE_SUB(NOW(), INTERVAL 100 DAY), 1);
