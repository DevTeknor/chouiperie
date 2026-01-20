import { body } from 'express-validator';

export const createPostValidation = [
    body('title')
        .trim()
        .custom((value, { req }) => {
            const isReply = !!req.body.parentId;
            
            // Allow empty title for replies (Controller sets default)
            if (isReply && (!value || value.length === 0)) return true;

            // Enforce length for new topics OR if a title is actually provided
            if (!value || value.length < 1 || value.length > 50) {
                throw new Error('Le titre doit faire entre 1 et 50 caractères');
            }
            return true;
        }),
    body('content')
        .trim()
        .isLength({ min: 1 })
        .withMessage('Le contenu ne peut pas être vide'),
    body('parentId')
        .optional({ nullable: true })
        .isInt()
        .withMessage('Parent ID doit être un entier'),
    body('imageIds')
        .optional()
        .isArray()
        .withMessage('imageIds doit être un tableau d\'entiers')
        .custom((value) => {
            if (!value) return true;
            return value.every((id: any) => Number.isInteger(id));
        })
        .withMessage('Chaque ID d\'image doit être un entier'),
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
