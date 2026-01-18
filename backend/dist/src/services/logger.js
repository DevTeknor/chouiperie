"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const winston_1 = require("winston");
const path_1 = __importDefault(require("path"));
// Define log level
const logLevel = process.env.NODE_ENV === 'production' ? 'info' : 'debug';
// Define log file paths
const logDir = path_1.default.join(__dirname, '../../logs');
const logger = (0, winston_1.createLogger)({
    level: logLevel,
    format: winston_1.format.combine(winston_1.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }), winston_1.format.errors({ stack: true }), winston_1.format.splat(), winston_1.format.json()),
    defaultMeta: { service: 'chouiperie-backend' },
    transports: [
        // Error logs
        new winston_1.transports.File({ filename: path_1.default.join(logDir, 'error.log'), level: 'error' }),
        // All logs
        new winston_1.transports.File({ filename: path_1.default.join(logDir, 'combined.log') }),
    ],
});
// If we're not in production then log to the `console`
if (process.env.NODE_ENV !== 'production') {
    logger.add(new winston_1.transports.Console({
        format: winston_1.format.combine(winston_1.format.colorize(), winston_1.format.simple()),
    }));
}
// Create logs directory if it doesn't exist (handled by Winston usually but good practice to ensure)
// Actually Winston creates the file but maybe not the dir if it's nested deep. 
// Standard winston file transport creates directory.
exports.default = logger;
