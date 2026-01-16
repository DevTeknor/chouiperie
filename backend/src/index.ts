import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import path from 'path';

// Charge les fichiers d'env par priorité :
// .env.<NODE_ENV>.local > .env.<NODE_ENV> > .env.local > .env
const NODE_ENV = process.env.NODE_ENV || 'development';
[`.env.${NODE_ENV}.local`, `.env.${NODE_ENV}`, '.env.local', '.env'].forEach(
    (envPath) => dotenv.config({ path: path.resolve(__dirname, '..', envPath), override: false })
    // Note: .env files are at root. __dirname is src. So ..
);

import authRoutes from './routes/auth';
import userRoutes from './routes/users';
import imageRoutes from './routes/images';
import postRoutes from './routes/posts';
import agRoutes from './routes/ag';
import authenticateToken from './middlewares/auth';
import { User } from './types';

const app: Express = express();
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
app.use((req, res, next) => {
    console.log(`[Request] ${req.method} ${req.url}`);
    next();
});

// CORS pour les fichiers statiques (/uploads)
app.use(
    '/uploads',
    cors({
        origin: allowedOrigins,
        credentials: true,
    }),
    express.static(path.join(__dirname, '..', 'uploads')) 
    // Explicit path joining is safer than relative 'uploads' 
    // because CWD might vary.
    // 'src' -> '..' -> 'backend' -> 'uploads'
);

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/images', imageRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/ag', agRoutes);

app.get('/home', authenticateToken, (req: Request, res: Response) => {
     // authenticateToken adds user to req
     const user = req.user as User;
    res.json({ message: `Bienvenue utilisateur ID: ${user?.userId}` });
});

app.listen(Number(PORT), HOST, () => {
    console.log(`Serveur démarré sur http://${HOST}:${PORT}`);
    console.log('Origines CORS autorisées :', allowedOrigins);
});
