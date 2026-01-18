"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.validate = void 0;
const express_validator_1 = require("express-validator");
const logger_1 = __importDefault(require("../services/logger"));
const validate = (req, res, next) => {
    const errors = (0, express_validator_1.validationResult)(req);
    if (errors.isEmpty()) {
        return next();
    }
    const extractedErrors = errors.array().map(err => ({
        [err.type === 'field' ? err.path : 'error']: err.msg,
    }));
    logger_1.default.warn(`[Validation Failed] ${req.method} ${req.originalUrl}`, { errors: extractedErrors, ip: req.ip });
    return res.status(400).json({
        error: true,
        message: 'Données invalides',
        errors: errors.array(),
    });
};
exports.validate = validate;
