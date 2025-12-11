const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const dotenv = require('dotenv');

// Charge les fichiers d'env par priorité :
// .env.<NODE_ENV>.local > .env.<NODE_ENV> > .env.local > .env
const NODE_ENV = process.env.NODE_ENV || 'development';
[`.env.${NODE_ENV}.local`, `.env.${NODE_ENV}`, '.env.local', '.env'].forEach(
    (path) => dotenv.config({ path, override: false })
);

const db = require('./db');
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const imageRoutes = require('./routes/images');
const postRoutes = require('./routes/posts');
const agRoutes = require('./routes/ag');
const authenticateToken = require('./middlewares/auth');

const app = express();
const PORT = process.env.PORT || 5000;
const HOST = '0.0.0.0';

// Derrière un reverse proxy (Nginx/Traefik) pour HTTPS
app.set('trust proxy', 1);

// Liste des origines autorisées (front en dev + LAN + public), surchargée via env
const envOrigins = process.env.FRONTEND_ORIGINS
    ? process.env.FRONTEND_ORIGINS.split(',').map((o) => o.trim())
    : [];
const allowedOrigins =
    envOrigins.length > 0
        ? envOrigins
        : [
              'http://localhost:3000',
              'http://192.168.1.30:3000',
              'http://90.90.109.18:3000',
              'https://90.90.109.18',
          ];

// CORS global
app.use(
    cors({
        origin: allowedOrigins,
        credentials: true,
    })
);

app.use(express.json());
app.use(cookieParser());

// CORS pour les fichiers statiques (/uploads)
app.use(
    '/uploads',
    cors({
        origin: allowedOrigins,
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

app.listen(PORT, HOST, () => {
    console.log(`Serveur démarré sur http://${HOST}:${PORT}`);
    console.log('Origines CORS autorisées :', allowedOrigins);
});
