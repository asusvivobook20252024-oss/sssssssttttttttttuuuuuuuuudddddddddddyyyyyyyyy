const pool = require('../config/database');
const { success, error, slugify } = require('../utils/helpers');

exports.getAll = async (req, res) => {
  try {
    const activeOnly = req.query.active !== 'false';
    const query = activeOnly
      ? 'SELECT * FROM platforms WHERE is_active = 1 ORDER BY sort_order, name'
      : 'SELECT * FROM platforms ORDER BY sort_order, name';
    const [platforms] = await pool.query(query);
    return success(res, platforms);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getBySlug = async (req, res) => {
  try {
    const [platforms] = await pool.query('SELECT * FROM platforms WHERE slug = ? AND is_active = 1', [req.params.slug]);
    if (!platforms.length) return error(res, 'Platform not found', 404);
    return success(res, platforms[0]);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.create = async (req, res) => {
  try {
    const { name, description, logo, banner, sort_order } = req.body;
    const slug = slugify(name);
    const [result] = await pool.query(
      'INSERT INTO platforms (name, slug, description, logo, banner, sort_order) VALUES (?, ?, ?, ?, ?, ?)',
      [name, slug, description, logo, banner, sort_order || 0]
    );
    return success(res, { id: result.insertId, slug }, 'Platform created', 201);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.update = async (req, res) => {
  try {
    const { name, description, logo, banner, is_active, sort_order } = req.body;
    const slug = name ? slugify(name) : undefined;
    await pool.query(
      `UPDATE platforms SET 
        name = COALESCE(?, name), slug = COALESCE(?, slug),
        description = COALESCE(?, description), logo = COALESCE(?, logo),
        banner = COALESCE(?, banner), is_active = COALESCE(?, is_active),
        sort_order = COALESCE(?, sort_order)
       WHERE id = ?`,
      [name, slug, description, logo, banner, is_active, sort_order, req.params.id]
    );
    return success(res, null, 'Platform updated');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.remove = async (req, res) => {
  try {
    await pool.query('DELETE FROM platforms WHERE id = ?', [req.params.id]);
    return success(res, null, 'Platform deleted');
  } catch (err) {
    return error(res, err.message, 500);
  }
};
