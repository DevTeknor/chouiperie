"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyTokenOnly = void 0;
exports.authenticateToken = authenticateToken;
exports.verifyTokenOptional = verifyTokenOptional;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET || 'secret-access';
function authenticateToken(req, res, next) {
    const token = req.cookies?.accessToken;
    if (!token) {
        res.sendStatus(401);
        return;
    }
    jsonwebtoken_1.default.verify(token, ACCESS_TOKEN_SECRET, (err, user) => {
        if (err) {
            console.error('[Auth] JWT Verify Error:', err.message);
            // Return 401 so client can try to refresh token
            res.status(401).json({ error: 'Token invalide ou expiré' });
            return;
        }
        req.user = user;
        next();
    });
}
function verifyTokenOptional(req, res, next) {
    const token = req.cookies?.accessToken;
    if (!token) {
        next();
        return;
    }
    jsonwebtoken_1.default.verify(token, ACCESS_TOKEN_SECRET, (err, user) => {
        if (!err) {
            req.user = user;
        }
        next();
    });
}
exports.verifyTokenOnly = authenticateToken;
exports.default = authenticateToken;
