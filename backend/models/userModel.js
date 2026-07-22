const pool = require('../config/database');

const UserModel = {
  findByEmail: async (email) => {
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0] || null;
  },
  findById: async (id) => {
    const [rows] = await pool.query(
      'SELECT id, name, email, avatar, role, email_verified, is_active, created_at FROM users WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  },
  count: async () => {
    const [[row]] = await pool.query('SELECT COUNT(*) as count FROM users');
    return row.count;
  },
};

module.exports = UserModel;
