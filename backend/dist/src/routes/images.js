"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const auth_1 = __importDefault(require("../middlewares/auth"));
const imageController = __importStar(require("../controllers/imageController"));
const router = express_1.default.Router();
// === Multer config avec sous-dossiers ===
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 Mo
const MAX_FILES = 100;
const allowedMime = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];
const storage = multer_1.default.diskStorage({
    destination: (req, file, cb) => {
        const now = new Date();
        // Adjust path to reach 'uploads' at root of backend (up 2 levels from src/routes)
        const folder = path_1.default.join(__dirname, '..', '..', 'uploads', `${now.getFullYear()}`, `${now.getMonth() + 1}`);
        fs_1.default.mkdirSync(folder, { recursive: true });
        cb(null, folder);
    },
    filename: (req, file, cb) => {
        const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
        const ext = path_1.default.extname(file.originalname);
        cb(null, unique + ext);
    },
});
const upload = (0, multer_1.default)({
    storage,
    limits: { fileSize: MAX_FILE_SIZE, files: MAX_FILES },
    fileFilter: (req, file, cb) => {
        if (!allowedMime.includes(file.mimetype)) {
            return cb(new Error('Type de fichier non autorisé'));
        }
        cb(null, true);
    },
});
// POST /api/images/upload (multi-fichiers)
router.post('/upload', auth_1.default, upload.array('images', MAX_FILES), imageController.uploadImages);
// GET /api/images/recent
router.get('/recent', auth_1.default, imageController.getRecentImages);
// GET /api/images/:id
router.get('/:id', auth_1.default, imageController.getImageById);
exports.default = router;
