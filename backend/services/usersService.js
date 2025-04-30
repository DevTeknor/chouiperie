const db = require('../db');

async function getFullUserByEmail(email) {
  const [rows] = await db.query(`
    SELECT u.user_id, u.firstname, u.lastname, u.email, u.password, r.name AS role, r.role_id, p.level
    FROM users u
    JOIN roles r ON u.role_id = r.role_id
    JOIN autoriser a ON r.role_id = a.role_id
    JOIN permissions p ON a.permission_id = p.permission_id
    WHERE u.email = ?
  `, [email]);

  return rows[0];
}

module.exports = { getFullUserByEmail };
