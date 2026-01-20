"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
const helmet_1 = __importDefault(require("helmet"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const logger_1 = __importDefault(require("./services/logger"));
// Charge les fichiers d'env par priorité :
// .env.<NODE_ENV>.local > .env.<NODE_ENV> > .env.local > .env
const NODE_ENV = process.env.NODE_ENV || 'development';
[`.env.${NODE_ENV}.local`, `.env.${NODE_ENV}`, '.env.local', '.env'].forEach((envPath) => dotenv_1.default.config({ path: path_1.default.resolve(__dirname, '..', envPath), override: false })
// Note: .env files are at root. __dirname is src. So ..
);
const auth_1 = __importDefault(require("./routes/auth"));
const posts_1 = __importDefault(require("./routes/posts"));
const images_1 = __importDefault(require("./routes/images"));
const users_1 = __importDefault(require("./routes/users"));
const ag_1 = __importDefault(require("./routes/ag"));
const notifications_1 = __importDefault(require("./routes/notifications"));
const auth_2 = __importDefault(require("./middlewares/auth"));
const errorHandler_1 = require("./middlewares/errorHandler");
const app = (0, express_1.default)();
const PORT = process.env.PORT || 5000;
const HOST = '0.0.0.0';
// Liste des origines autorisées (front en dev + LAN + public), surchargée via env
const envOrigins = process.env.FRONTEND_ORIGINS
    ? process.env.FRONTEND_ORIGINS.split(',').map((o) => o.trim())
    : [];
const allowedOrigins = envOrigins.length > 0
    ? envOrigins
    : [
        'http://localhost:3000',
        'http://192.168.1.30:3000',
        'http://90.90.109.18:3000',
        'https://90.90.109.18',
    ];
// CORS global - Must be first!
app.use((0, cors_1.default)({
    origin: allowedOrigins,
    credentials: true,
}));
// Derrière un reverse proxy (Nginx/Traefik/Caddy) pour HTTPS
app.set('trust proxy', 1);
// Sécurité HTTP (Helmet)
app.use((0, helmet_1.default)({
    crossOriginResourcePolicy: { policy: "cross-origin" }, // Autoriser le chargement des images
}));
// Rate Limiting (100 requêtes / 15min par IP -> Passé à 5000 pour dev)
const limiter = (0, express_rate_limit_1.default)({
    windowMs: 15 * 60 * 1000,
    max: 5000,
    standardHeaders: true,
    legacyHeaders: false,
});
app.use('/api', limiter);
app.use(express_1.default.json());
app.use((0, cookie_parser_1.default)());
// Logging Middleware
app.use((req, res, next) => {
    logger_1.default.info(`[Request] ${req.method} ${req.url}`, { ip: req.ip });
    next();
});
// CORS pour les fichiers statiques (/uploads)
app.use('/uploads', (0, cors_1.default)({
    origin: allowedOrigins,
    credentials: true,
}), express_1.default.static(path_1.default.join(__dirname, '..', 'uploads')));
app.use('/api/auth', auth_1.default);
app.use('/api/users', users_1.default);
app.use('/api/images', images_1.default);
app.use('/api/posts', posts_1.default);
app.use('/api/ag', ag_1.default);
app.use('/api/notifications', notifications_1.default);
app.get('/home', auth_2.default, (req, res) => {
    // authenticateToken adds user to req
    const user = req.user;
    res.json({ message: `Bienvenue utilisateur ID: ${user?.userId}` });
});
// Middleware de gestion d'erreur (DOIT être à la fin)
app.use(errorHandler_1.errorHandler);
app.listen(Number(PORT), HOST, () => {
    logger_1.default.info(`Serveur démarré sur http://${HOST}:${PORT}`);
    logger_1.default.info('Origines CORS autorisées :', allowedOrigins);
});
