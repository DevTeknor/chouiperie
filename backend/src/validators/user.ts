import { body } from 'express-validator';

export const updateUserValidation = [
    body('firstname')
        .optional()
        .trim()
        .isLength({ min: 1, max: 50 })
        .withMessage('Le prénom doit faire entre 1 et 50 caractères'),
    body('lastname')
        .optional()
        .trim()
        .isLength({ min: 1, max: 50 })
        .withMessage('Le nom doit faire entre 1 et 50 caractères'),
    body('email')
        .optional()
        .isEmail()
        .withMessage('Email invalide')
        .normalizeEmail(),
    body('password')
        .optional()
        .isLength({ min: 12 })
        .withMessage('Le mot de passe doit faire au moins 12 caractères'),
    body('bio')
        .optional()
        .trim()
        .isLength({ max: 500 })
        .withMessage('La bio ne doit pas dépasser 500 caractères'),
    body('location')
        .optional()
        .trim()
        .isLength({ max: 100 })
        .withMessage('La localisation ne doit pas dépasser 100 caractères'),
];
