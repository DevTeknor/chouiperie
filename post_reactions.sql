CREATE TABLE IF NOT EXISTS post_reactions (
    user_id INT NOT NULL,
    post_id INT NOT NULL,
    reaction VARCHAR(10) NOT NULL,
    PRIMARY KEY (user_id, post_id),
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (post_id) REFERENCES posts(post_id) ON DELETE CASCADE
);
