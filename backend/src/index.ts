import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import path from 'path';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import logger from './services/logger';

// Charge les fichiers d'env par priorité :
// .env.<NODE_ENV>.local > .env.<NODE_ENV> > .env.local > .env
const NODE_ENV = process.env.NODE_ENV || 'development';
[`.env.${NODE_ENV}.local`, `.env.${NODE_ENV}`, '.env.local', '.env'].forEach(
    (envPath) => dotenv.config({ path: path.resolve(__dirname, '..', envPath), override: false })
    // Note: .env files are at root. __dirname is src. So ..
);

import authRoutes from './routes/auth';
import postRoutes from './routes/posts';
import imageRoutes from './routes/images';
import userRoutes from './routes/users';
import agRoutes from './routes/ag';
import documentRoutes from './routes/documents';
import notificationRoutes from './routes/notifications';
import authenticateToken from './middlewares/auth';
import { errorHandler } from './middlewares/errorHandler';
import { User } from './types';

const app: Express = express();
const PORT = process.env.PORT || 5000;
const HOST = '0.0.0.0';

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

// CORS global - Must be first!
app.use(
    cors({
        origin: allowedOrigins,
        credentials: true,
    })
);

// Derrière un reverse proxy (Nginx/Traefik/Caddy) pour HTTPS
app.set('trust proxy', 1);

// Sécurité HTTP (Helmet)
app.use(helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" }, // Autoriser le chargement des images
}));

// Rate Limiting (100 requêtes / 15min par IP -> Passé à 5000 pour dev)
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, 
    max: 5000,
    standardHeaders: true, 
    legacyHeaders: false,
});
app.use('/api', limiter); 

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(cookieParser());

// Logging Middleware
app.use((req, res, next) => {
    logger.info(`[Request] ${req.method} ${req.url}`, { ip: req.ip });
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
);

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/images', imageRoutes);
app.use('/api/posts', postRoutes);
import statsRoutes from './routes/statsRoutes';
// ...
app.use('/api/ag', agRoutes);
app.use('/api/documents', documentRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/stats', statsRoutes);
app.get('/api/test-encoding', (req, res) => {
    res.json({ message: "Ceci est un test d'encodage : é à è î ô û ç € ❤️" });
});

app.get('/home', authenticateToken, (req: Request, res: Response) => {
     // authenticateToken adds user to req
     const user = req.user as User;
    res.json({ message: `Bienvenue utilisateur ID: ${user?.userId}` });
});

// Middleware de gestion d'erreur (DOIT être à la fin)
app.use(errorHandler);

app.listen(Number(PORT), HOST, () => {
    logger.info(`Serveur démarré sur http://${HOST}:${PORT}`);
    logger.info('Origines CORS autorisées :', allowedOrigins);
});
