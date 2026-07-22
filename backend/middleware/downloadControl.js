const pool = require('../config/database');

async function checkDownloadPermission(userId, fileType, resourceType = 'global', resourceId = null) {
  const [settings] = await pool.query(
    "SELECT setting_value FROM settings WHERE setting_key = 'download_enabled'"
  );
  if (settings[0]?.setting_value === '0') return { allowed: false, reason: 'Downloads disabled globally' };

  const [perms] = await pool.query(
    `SELECT * FROM download_permissions 
     WHERE (resource_type = ? AND (resource_id = ? OR resource_id IS NULL))
        OR resource_type = 'global'
     ORDER BY FIELD(resource_type, 'file', 'lecture', 'chapter', 'subject', 'batch', 'platform', 'global')
     LIMIT 1`,
    [resourceType, resourceId]
  );

  const perm = perms[0];
  if (!perm || !perm.download_enabled) return { allowed: false, reason: 'Download not permitted' };
  if (perm.login_required && !userId) return { allowed: false, reason: 'Login required', loginRequired: true };

  if (perm.max_downloads > 0 && userId) {
    const [count] = await pool.query(
      'SELECT COUNT(*) as cnt FROM download_history WHERE user_id = ? AND file_type = ?',
      [userId, fileType]
    );
    if (count[0].cnt >= perm.max_downloads) return { allowed: false, reason: 'Download limit reached' };
  }

  return { allowed: true };
}

module.exports = { checkDownloadPermission };
