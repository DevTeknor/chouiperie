"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = errorHandler;
const logger_1 = __importDefault(require("../services/logger"));
function errorHandler(err, req, res, next) {
    logger_1.default.error(`[Error] ${err.message}`, { stack: err.stack, method: req.method, url: req.url });
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Une erreur interne est survenue';
    res.status(statusCode).json({
        error: true,
        message: message,
    });
}
