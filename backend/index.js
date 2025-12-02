const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
require('dotenv').config();

const db = require('./db');
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const imageRoutes = require('./routes/images');
const postRoutes = require('./routes/posts');
const agRoutes = require('./routes/ag');
const authenticateToken = require('./middlewares/auth');

const app = express();
const PORT = process.env.PORT || 5000;

// CORS configuration
app.use(
    cors({
        origin: 'http://90.90.109.18:3000',
        credentials: true,
    })
);

app.use(express.json());
app.use(cookieParser());

app.use(
    '/uploads',
    cors({
        origin: 'http://90.90.109.18:3000',
        credentials: true,
    }),
    express.static('uploads')
);

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/images', imageRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/ag', agRoutes);

app.get('/home', authenticateToken, (req, res) => {
    res.json({ message: `Bienvenue utilisateur ID: ${req.user.userId}` });
});

app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://192.168.1.30:${PORT}`);
});
