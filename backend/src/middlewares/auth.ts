import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { User } from '../types';

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET || 'secret-access';

// Extending Request locally for usage in this middleware and downstream handlers if they import it
// But usually, we augment the global Express namespace.
// For now, let's use a specific interface or cast.
declare global {
    namespace Express {
        interface Request {
            user?: Partial<User>; // jwt payload might be subset of User
        }
    }
}

export function authenticateToken(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const token = req.cookies?.accessToken;

    if (!token) {
        res.sendStatus(401);
        return;
    }

    jwt.verify(token, ACCESS_TOKEN_SECRET, (err: any, user: any) => {
        if (err) {
            console.error('[Auth] JWT Verify Error:', err.message);
            // Return 401 so client can try to refresh token
            res.status(401).json({ error: 'Token invalide ou expiré' });
            return;
        }
        req.user = user;
        next();
    });
}

export function verifyTokenOptional(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const token = req.cookies?.accessToken;

    if (!token) {
        next();
        return;
    }

    jwt.verify(token, ACCESS_TOKEN_SECRET, (err: any, user: any) => {
        if (!err) {
            req.user = user;
        }
        next();
    });
}

export const verifyTokenOnly = authenticateToken;
export default authenticateToken;
