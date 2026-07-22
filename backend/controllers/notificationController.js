const pool = require('../config/database');
const { success, error } = require('../utils/helpers');

exports.getNotifications = async (req, res) => {
  try {
    const [notifications] = await pool.query(
      `SELECT * FROM notifications WHERE user_id = ? OR is_global = 1 ORDER BY created_at DESC LIMIT 50`,
      [req.user.id]
    );
    return success(res, notifications);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.markRead = async (req, res) => {
  try {
    await pool.query('UPDATE notifications SET is_read = 1 WHERE id = ? AND (user_id = ? OR is_global = 1)', [
      req.params.id, req.user.id,
    ]);
    return success(res, null, 'Marked as read');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.markAllRead = async (req, res) => {
  try {
    await pool.query('UPDATE notifications SET is_read = 1 WHERE user_id = ? OR is_global = 1', [req.user.id]);
    return success(res, null, 'All marked as read');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.create = async (req, res) => {
  try {
    const { title, message, notification_type, user_id, is_global } = req.body;
    const [result] = await pool.query(
      'INSERT INTO notifications (title, message, notification_type, user_id, is_global) VALUES (?, ?, ?, ?, ?)',
      [title, message, notification_type || 'system', user_id || null, is_global ? 1 : 0]
    );
    return success(res, { id: result.insertId }, 'Notification created', 201);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getAll = async (req, res) => {
  try {
    const [notifications] = await pool.query('SELECT * FROM notifications ORDER BY created_at DESC LIMIT 200');
    return success(res, notifications);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.remove = async (req, res) => {
  try {
    await pool.query('DELETE FROM notifications WHERE id = ?', [req.params.id]);
    return success(res, null, 'Notification deleted');
  } catch (err) {
    return error(res, err.message, 500);
  }
};
