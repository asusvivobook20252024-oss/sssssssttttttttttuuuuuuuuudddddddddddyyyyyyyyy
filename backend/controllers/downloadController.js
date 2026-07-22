const path = require('path');
const fs = require('fs');
const pool = require('../config/database');
const { success, error } = require('../utils/helpers');
const { checkDownloadPermission } = require('../middleware/downloadControl');
const { uploadBase } = require('../middleware/upload');

exports.downloadFile = async (req, res) => {
  try {
    const { fileType, filePath } = req.query;
    if (!filePath) return error(res, 'File path required');

    const perm = await checkDownloadPermission(req.user?.id, fileType || 'resource', 'file', null);
    if (!perm.allowed) {
      if (perm.loginRequired) return error(res, 'Login required to download', 401);
      return error(res, perm.reason, 403);
    }

    const cleanPath = filePath.replace(/^\/uploads\//, '');
    const fullPath = path.join(uploadBase, cleanPath);

    if (!fs.existsSync(fullPath)) return error(res, 'File not found', 404);

    const fileName = path.basename(fullPath);
    await pool.query(
      'INSERT INTO download_history (user_id, file_type, file_name, file_path, ip_address) VALUES (?, ?, ?, ?, ?)',
      [req.user?.id || null, fileType || 'resource', fileName, filePath, req.ip]
    );

    res.download(fullPath, fileName);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getHistory = async (req, res) => {
  try {
    const [history] = await pool.query(
      'SELECT * FROM download_history WHERE user_id = ? ORDER BY created_at DESC LIMIT 100',
      [req.user.id]
    );
    return success(res, history);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getAllDownloads = async (req, res) => {
  try {
    const [history] = await pool.query('SELECT * FROM download_history ORDER BY created_at DESC LIMIT 500');
    return success(res, history);
  } catch (err) {
    return error(res, err.message, 500);
  }
};
