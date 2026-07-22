const pool = require('../config/database');

const logActivity = async (userId, action, entityType = null, entityId = null, details = null, ip = null) => {
  try {
    await pool.query(
      'INSERT INTO activity_logs (user_id, action, entity_type, entity_id, details, ip_address) VALUES (?, ?, ?, ?, ?, ?)',
      [userId, action, entityType, entityId, details ? JSON.stringify(details) : null, ip]
    );
  } catch (err) {
    console.error('Activity log error:', err.message);
  }
};

const activityLogger = (action, entityType) => (req, res, next) => {
  const originalJson = res.json.bind(res);
  res.json = (body) => {
    if (body?.success) {
      logActivity(req.user?.id || null, action, entityType, req.params?.id || null, null, req.ip);
    }
    return originalJson(body);
  };
  next();
};

module.exports = { logActivity, activityLogger };
