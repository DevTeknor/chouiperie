-- Insert dummy images linked to recent posts
-- Assuming post_ids exist from previous seed. We can target them roughly by subquery or manual IDs if sequential.
-- Recent posts will have high IDs. Let's rely on IDs being auto-increment and high.
-- Actually, I'll insert images for the *latest* posts found.

INSERT INTO images (image_url, description, user_id, uploaded_at, post_id)
SELECT 'https://picsum.photos/id/1018/800/600', 'Nature', 1, NOW(), post_id FROM posts ORDER BY uploaded_at DESC LIMIT 1 OFFSET 0;

INSERT INTO images (image_url, description, user_id, uploaded_at, post_id)
SELECT 'https://picsum.photos/id/1015/800/600', 'Rivière', 1, NOW(), post_id FROM posts ORDER BY uploaded_at DESC LIMIT 1 OFFSET 2;

INSERT INTO images (image_url, description, user_id, uploaded_at, post_id)
SELECT 'https://picsum.photos/id/1019/800/600', 'Montagne', 1, NOW(), post_id FROM posts ORDER BY uploaded_at DESC LIMIT 1 OFFSET 4;

-- Add checking if tags exist or just ignore tags for now as they are optional
