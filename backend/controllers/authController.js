const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const db = require('../db');
const { getFullUserByEmail } = require('../services/usersService');

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET || 'secret-access';
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET || 'secret-refresh';
const ACCESS_TOKEN_EXPIRE = '15m';
const REFRESH_TOKEN_EXPIRE = '7d';

function generateAccessToken(user) {
  return jwt.sign({
    userId: user.user_id,
    firstname: user.firstname,
    lastname: user.lastname,
    role: user.role,
    level: user.level
  }, ACCESS_TOKEN_SECRET, { expiresIn: ACCESS_TOKEN_EXPIRE });
}

function generateRefreshToken(user) {
  return jwt.sign({ userId: user.user_id }, REFRESH_TOKEN_SECRET, { expiresIn: REFRESH_TOKEN_EXPIRE });
}

// LOGIN
exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await getFullUserByEmail(email);

    if (!user) {
      return res.status(401).json({ error: 'Email invalide' });
    }

    const passwordValid = await bcrypt.compare(password, user.password);
    if (!passwordValid) {
      return res.status(401).json({ error: 'Mot de passe incorrect' });
    }

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    res.cookie('accessToken', accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'Lax', // A changer en 'Strict' pour la prod
      maxAge: 15 * 60 * 1000, // 15 min
    });
    
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'Lax', // A changer en 'Strict' pour la prod
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 jours
    });

    res.json({ message: 'Connexion réussie' });
  } catch (err) {
    console.error('Erreur login :', err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// LOGOUT
exports.logout = (req, res) => {
  res.clearCookie('accessToken', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'Strict'
  });
  res.clearCookie('refreshToken', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'Strict'
  });

  res.json({ message: 'Déconnexion réussie' });
};

