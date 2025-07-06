const db = require('../db');

async function getFullUserByEmail(email) {
  const [rows] = await db.query(`
    SELECT u.user_id, u.firstname, u.lastname, u.email, u.password, r.name AS role, r.role_id, r.level
    FROM users u
    JOIN roles r ON u.role_id = r.role_id
    WHERE u.email = ?
  `, [email]);

  return rows[0];
}

module.exports = { getFullUserByEmail };
