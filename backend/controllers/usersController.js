// const db = require('../db');

exports.getCurrentUser = (req, res) => {
  const { userId, firstname, lastname, role, level } = req.user;

  if (!userId) return res.status(404).json({ error: 'Utilisateur non trouvé dans le token' });

  res.json({ userId, firstname, lastname, role, level });
};
