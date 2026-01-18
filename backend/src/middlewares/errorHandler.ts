import { Request, Response, NextFunction } from 'express';
import logger from '../services/logger';

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
    logger.error(`[Error] ${err.message}`, { stack: err.stack, method: req.method, url: req.url });

    const statusCode = err.statusCode || 500;
    const message = err.message || 'Une erreur interne est survenue';

    res.status(statusCode).json({
        error: true,
        message: message,
    });
}
