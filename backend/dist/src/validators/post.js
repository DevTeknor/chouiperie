"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updatePostValidation = exports.createPostValidation = void 0;
const express_validator_1 = require("express-validator");
exports.createPostValidation = [
    (0, express_validator_1.body)('title')
        .trim()
        .isLength({ min: 1, max: 50 })
        .withMessage('Le titre doit faire entre 1 et 50 caractères'),
    (0, express_validator_1.body)('content')
        .trim()
        .isLength({ min: 1 })
        .withMessage('Le contenu ne peut pas être vide'),
    (0, express_validator_1.body)('parentId')
        .optional()
        .isInt()
        .withMessage('Parent ID doit être un entier'),
];
exports.updatePostValidation = [
    (0, express_validator_1.body)('title')
        .optional()
        .trim()
        .isLength({ min: 1, max: 50 })
        .withMessage('Le titre doit faire entre 1 et 50 caractères'),
    (0, express_validator_1.body)('content')
        .optional()
        .trim()
        .isLength({ min: 1 })
        .withMessage('Le contenu ne peut pas être vide'),
];
