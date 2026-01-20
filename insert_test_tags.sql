-- Clean up existing Date-based tags to avoid duplicates/confusion
DELETE FROM image_tags WHERE tag_id IN (SELECT tag_id FROM tags WHERE name REGEXP '^[A-Z][a-z]+ [0-9]{4}$'); -- Remove "Janvier 2026" style
DELETE FROM tags WHERE name REGEXP '^[A-Z][a-z]+ [0-9]{4}$';

-- 1. Create French Month tags (e.g., "Janvier") ONLY based on existing images
INSERT IGNORE INTO tags (name)
SELECT DISTINCT ELT(MONTH(uploaded_at), 'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre')
FROM images;

-- 2. Create Year tags (e.g., "2025")
INSERT IGNORE INTO tags (name)
SELECT DISTINCT CAST(YEAR(uploaded_at) AS CHAR)
FROM images;

-- 3. Link Month tags to images
INSERT IGNORE INTO image_tags (image_id, tag_id)
SELECT i.image_id, t.tag_id
FROM images i
JOIN tags t ON t.name = ELT(MONTH(i.uploaded_at), 'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre');

-- 4. Link Year tags to images
INSERT IGNORE INTO image_tags (image_id, tag_id)
SELECT i.image_id, t.tag_id
FROM images i
JOIN tags t ON t.name = CAST(YEAR(i.uploaded_at) AS CHAR);

-- 5. Add some random decorative tags for visual testing (if not already there)
INSERT IGNORE INTO tags (name) VALUES 
('Nature'), ('Vacances'), ('Portrait'), ('Paysage'), ('Souvenir'), ('Détente');

-- Link them randomly (to images 1-20 for visibility)
INSERT IGNORE INTO image_tags (image_id, tag_id)
SELECT i.image_id, t.tag_id
FROM images i
JOIN tags t
WHERE i.image_id <= 20 AND t.name = 'Nature' AND i.image_id % 2 = 0;

INSERT IGNORE INTO image_tags (image_id, tag_id)
SELECT i.image_id, t.tag_id
FROM images i
JOIN tags t
WHERE i.image_id <= 20 AND t.name = 'Vacances' AND i.image_id % 3 = 0;
