import { createLogger, format, transports } from 'winston';
import path from 'path';

// Define log level
const logLevel = process.env.NODE_ENV === 'production' ? 'info' : 'debug';

// Define log file paths
const logDir = path.join(__dirname, '../../logs');

const logger = createLogger({
    level: logLevel,
    format: format.combine(
        format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        format.errors({ stack: true }),
        format.splat(),
        format.json()
    ),
    defaultMeta: { service: 'chouiperie-backend' },
    transports: [
        // Error logs
        new transports.File({ filename: path.join(logDir, 'error.log'), level: 'error' }),
        // All logs
        new transports.File({ filename: path.join(logDir, 'combined.log') }),
    ],
});

// If we're not in production then log to the `console`
if (process.env.NODE_ENV !== 'production') {
    logger.add(
        new transports.Console({
            format: format.combine(
                format.colorize(),
                format.simple()
            ),
        })
    );
}

// Create logs directory if it doesn't exist (handled by Winston usually but good practice to ensure)
// Actually Winston creates the file but maybe not the dir if it's nested deep. 
// Standard winston file transport creates directory.

export default logger;
