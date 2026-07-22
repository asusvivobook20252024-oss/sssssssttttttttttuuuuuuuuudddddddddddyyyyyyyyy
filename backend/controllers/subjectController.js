const pool = require('../config/database');
const { success, error, slugify } = require('../utils/helpers');

exports.getByBatch = async (req, res) => {
  try {
    const { batchId } = req.params;
    const [subjects] = await pool.query(
      'SELECT * FROM subjects WHERE batch_id = ? AND is_active = 1 ORDER BY sort_order, name',
      [batchId]
    );
    return success(res, subjects);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getBySlug = async (req, res) => {
  try {
    const { platformSlug, batchSlug, subjectSlug } = req.params;
    const [subjects] = await pool.query(
      `SELECT s.*, b.name as batch_name, b.slug as batch_slug, p.name as platform_name
       FROM subjects s JOIN batches b ON s.batch_id = b.id JOIN platforms p ON b.platform_id = p.id
       WHERE p.slug = ? AND b.slug = ? AND s.slug = ? AND s.is_active = 1`,
      [platformSlug, batchSlug, subjectSlug]
    );
    if (!subjects.length) return error(res, 'Subject not found', 404);
    return success(res, subjects[0]);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getAll = async (req, res) => {
  try {
    const [subjects] = await pool.query(
      `SELECT s.*, b.name as batch_name FROM subjects s JOIN batches b ON s.batch_id = b.id ORDER BY s.created_at DESC`
    );
    return success(res, subjects);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.create = async (req, res) => {
  try {
    const { batch_id, name, description, icon, sort_order } = req.body;
    const slug = slugify(name);
    const [result] = await pool.query(
      'INSERT INTO subjects (batch_id, name, slug, description, icon, sort_order) VALUES (?, ?, ?, ?, ?, ?)',
      [batch_id, name, slug, description, icon, sort_order || 0]
    );
    return success(res, { id: result.insertId, slug }, 'Subject created', 201);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.update = async (req, res) => {
  try {
    const { name, description, icon, is_active, sort_order } = req.body;
    const slug = name ? slugify(name) : undefined;
    await pool.query(
      `UPDATE subjects SET name=COALESCE(?,name), slug=COALESCE(?,slug), description=COALESCE(?,description),
       icon=COALESCE(?,icon), is_active=COALESCE(?,is_active), sort_order=COALESCE(?,sort_order) WHERE id=?`,
      [name, slug, description, icon, is_active, sort_order, req.params.id]
    );
    return success(res, null, 'Subject updated');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.remove = async (req, res) => {
  try {
    await pool.query('DELETE FROM subjects WHERE id = ?', [req.params.id]);
    return success(res, null, 'Subject deleted');
  } catch (err) {
    return error(res, err.message, 500);
  }
};
