const pool = require('../config/database');
const { success, error } = require('../utils/helpers');

exports.getDashboard = async (req, res) => {
  try {
    const [[users]] = await pool.query('SELECT COUNT(*) as count FROM users');
    const [[platforms]] = await pool.query('SELECT COUNT(*) as count FROM platforms');
    const [[batches]] = await pool.query('SELECT COUNT(*) as count FROM batches');
    const [[lectures]] = await pool.query('SELECT COUNT(*) as count FROM lectures');
    const [[downloads]] = await pool.query('SELECT COUNT(*) as count FROM download_history');
    const [recentLogs] = await pool.query(
      `SELECT al.*, u.name as user_name FROM activity_logs al LEFT JOIN users u ON al.user_id=u.id ORDER BY al.created_at DESC LIMIT 20`
    );
    const [recentUsers] = await pool.query(
      'SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC LIMIT 10'
    );
    return success(res, {
      stats: { users: users.count, platforms: platforms.count, batches: batches.count, lectures: lectures.count, downloads: downloads.count },
      recentLogs,
      recentUsers,
    });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getUsers = async (req, res) => {
  try {
    const [users] = await pool.query(
      'SELECT id, name, email, role, is_active, email_verified, created_at, last_login FROM users ORDER BY created_at DESC'
    );
    return success(res, users);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.updateUser = async (req, res) => {
  try {
    const { role, is_active } = req.body;
    await pool.query('UPDATE users SET role=COALESCE(?,role), is_active=COALESCE(?,is_active) WHERE id=?', [
      role, is_active, req.params.id,
    ]);
    return success(res, null, 'User updated');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.deleteUser = async (req, res) => {
  try {
    await pool.query('DELETE FROM users WHERE id = ? AND role != "superadmin"', [req.params.id]);
    return success(res, null, 'User deleted');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getLogs = async (req, res) => {
  try {
    const [logs] = await pool.query(
      `SELECT al.*, u.name as user_name FROM activity_logs al LEFT JOIN users u ON al.user_id=u.id ORDER BY al.created_at DESC LIMIT 500`
    );
    return success(res, logs);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getDownloadPermissions = async (req, res) => {
  try {
    const [perms] = await pool.query('SELECT * FROM download_permissions ORDER BY id');
    return success(res, perms);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.setDownloadPermission = async (req, res) => {
  try {
    const { resource_type, resource_id, file_type, download_enabled, login_required, is_free, max_downloads } = req.body;
    const [result] = await pool.query(
      `INSERT INTO download_permissions (resource_type, resource_id, file_type, download_enabled, login_required, is_free, max_downloads)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [resource_type, resource_id, file_type, download_enabled ?? 1, login_required ?? 0, is_free ?? 1, max_downloads ?? 0]
    );
    return success(res, { id: result.insertId }, 'Permission created', 201);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.updateDownloadPermission = async (req, res) => {
  try {
    const { download_enabled, login_required, is_free, max_downloads } = req.body;
    await pool.query(
      `UPDATE download_permissions SET download_enabled=COALESCE(?,download_enabled), login_required=COALESCE(?,login_required),
       is_free=COALESCE(?,is_free), max_downloads=COALESCE(?,max_downloads) WHERE id=?`,
      [download_enabled, login_required, is_free, max_downloads, req.params.id]
    );
    return success(res, null, 'Permission updated');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.uploadFile = async (req, res) => {
  try {
    if (!req.file) return error(res, 'No file uploaded');
    const filePath = `/uploads/${req.params.type}/${req.file.filename}`;
    return success(res, { path: filePath, filename: req.file.filename, size: req.file.size }, 'File uploaded');
  } catch (err) {
    return error(res, err.message, 500);
  }
};
