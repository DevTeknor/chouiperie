import nodemailer from 'nodemailer';
import logger from './logger';

const SMTP_HOST = process.env.SMTP_HOST;
const SMTP_PORT = Number(process.env.SMTP_PORT) || 587;
const SMTP_USER = process.env.SMTP_USER;
const SMTP_PASS = process.env.SMTP_PASS;
const FROM_EMAIL = process.env.FROM_EMAIL || '"Support Chouiperie" <no-reply@chouiperie.com>';
const FRONTEND_URL = process.env.FRONTEND_ORIGINS ? process.env.FRONTEND_ORIGINS.split(',')[0] : 'http://localhost:3000';

const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: false, // true for 465, false for other ports
    auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
    },
});

export const sendPasswordResetEmail = async (to: string, token: string) => {
    if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
        logger.warn('[EmailService] SMTP not configured. Skipping email sending.');
        if (process.env.NODE_ENV !== 'production') {
             logger.info(`[EmailService] Mock Link: ${FRONTEND_URL}/reset-password?token=${token}`);
        }
        return;
    }

    const resetLink = `${FRONTEND_URL}/reset-password?token=${token}`;

    const html = `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h2>Réinitialisation de mot de passe</h2>
        <p>Vous avez demandé la réinitialisation de votre mot de passe.</p>
        <p>Cliquez sur le lien ci-dessous pour procéder (valide 15 minutes) :</p>
        <a href="${resetLink}" style="display: inline-block; background-color: #007bff; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; margin: 20px 0;">Réinitialiser mon mot de passe</a>
        <p>Si vous n'êtes pas à l'origine de cette demande, ignorez cet email.</p>
    </div>
    `;

    try {
        await transporter.sendMail({
            from: FROM_EMAIL,
            to,
            subject: 'Réinitialisation de mot de passe - Chouiperie',
            html,
        });
        logger.info(`[EmailService] Reset email sent to ${to}`);
    } catch (error) {
        logger.error('[EmailService] Error sending email:', error);
        throw new Error('Erreur lors de l\'envoi de l\'email');
    }
};
