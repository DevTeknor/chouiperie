import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import logger from '../services/logger';

export const validate = (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (errors.isEmpty()) {
        return next();
    }

    const extractedErrors = errors.array().map(err => ({
        [err.type === 'field' ? err.path : 'error']: err.msg,
    }));

    logger.warn(`[Validation Failed] ${req.method} ${req.originalUrl}`, { errors: extractedErrors, ip: req.ip });

    return res.status(400).json({
        error: true,
        message: 'Données invalides',
        errors: errors.array(),
    });
};
