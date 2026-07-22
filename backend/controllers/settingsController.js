const pool = require('../config/database');
const { success, error } = require('../utils/helpers');

exports.getSettings = async (req, res) => {
  try {
    const [settings] = await pool.query('SELECT * FROM settings');
    const obj = {};
    settings.forEach((s) => { obj[s.setting_key] = s.setting_value; });
    return success(res, obj);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.updateSettings = async (req, res) => {
  try {
    const settings = req.body;
    for (const [key, value] of Object.entries(settings)) {
      await pool.query(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)',
        [key, value]
      );
    }
    return success(res, null, 'Settings updated');
  } catch (err) {
    return error(res, err.message, 500);
  }
};
