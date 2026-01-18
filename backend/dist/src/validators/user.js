"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateUserValidation = void 0;
const express_validator_1 = require("express-validator");
exports.updateUserValidation = [
    (0, express_validator_1.body)('firstname')
        .optional()
        .trim()
        .isLength({ min: 1, max: 50 })
        .withMessage('Le prénom doit faire entre 1 et 50 caractères'),
    (0, express_validator_1.body)('lastname')
        .optional()
        .trim()
        .isLength({ min: 1, max: 50 })
        .withMessage('Le nom doit faire entre 1 et 50 caractères'),
    (0, express_validator_1.body)('email')
        .optional()
        .isEmail()
        .withMessage('Email invalide')
        .normalizeEmail(),
    (0, express_validator_1.body)('password')
        .optional()
        .isLength({ min: 12 })
        .withMessage('Le mot de passe doit faire au moins 12 caractères'),
];
