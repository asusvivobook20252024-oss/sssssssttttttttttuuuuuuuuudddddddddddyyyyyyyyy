const pool = require('../config/database');

async function notifyNewContent(type, title, resourceId = null) {
  const typeMap = { lecture: 'lecture', pdf: 'pdf', notes: 'notes' };
  const notificationType = typeMap[type] || 'system';
  await pool.query(
    'INSERT INTO notifications (title, message, notification_type, resource_id, is_global) VALUES (?, ?, ?, ?, 1)',
    [`New ${type} added`, title, notificationType, resourceId]
  );
}

module.exports = { notifyNewContent };
