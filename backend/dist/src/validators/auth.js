"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.passwordResetValidation = exports.loginValidation = void 0;
const express_validator_1 = require("express-validator");
exports.loginValidation = [
    (0, express_validator_1.body)('email')
        .isEmail()
        .withMessage('Email invalide')
        .normalizeEmail(),
    (0, express_validator_1.body)('password')
        .isLength({ min: 1 })
        .withMessage('Le mot de passe est requis'),
];
exports.passwordResetValidation = [
    (0, express_validator_1.body)('email')
        .isEmail()
        .withMessage('Email invalide')
        .normalizeEmail(),
];
