import { body } from 'express-validator';

export const createPostValidation = [
    body('title')
        .trim()
        .isLength({ min: 1, max: 50 })
        .withMessage('Le titre doit faire entre 1 et 50 caractères'),
    body('content')
        .trim()
        .isLength({ min: 1 })
        .withMessage('Le contenu ne peut pas être vide'),
    body('parentId')
        .optional()
        .isInt()
        .withMessage('Parent ID doit être un entier'),
];

export const updatePostValidation = [
    body('title')
        .optional()
        .trim()
        .isLength({ min: 1, max: 50 })
        .withMessage('Le titre doit faire entre 1 et 50 caractères'),
    body('content')
        .optional()
        .trim()
        .isLength({ min: 1 })
        .withMessage('Le contenu ne peut pas être vide'),
];
