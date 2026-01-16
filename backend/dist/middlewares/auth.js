"use strict";
const jwt = require('jsonwebtoken');
const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET || 'secret-access';
function authenticateToken(req, res, next) {
    const token = req.cookies.accessToken;
    if (!token)
        return res.sendStatus(401);
    jwt.verify(token, ACCESS_TOKEN_SECRET, (err, user) => {
        if (err)
            return res.sendStatus(403);
        req.user = user;
        next();
    });
}
module.exports = authenticateToken;
