import { body } from 'express-validator';

export const loginValidation = [
    body('email')
        .isEmail()
        .withMessage('Email invalide')
        .normalizeEmail(),
    body('password')
        .isLength({ min: 1 })
        .withMessage('Le mot de passe est requis'),
];

export const passwordResetValidation = [
    body('email')
        .isEmail()
        .withMessage('Email invalide')
        .normalizeEmail(),
];
