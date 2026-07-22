const pool = require('../config/database');
const { success, error, slugify } = require('../utils/helpers');

exports.getByPlatform = async (req, res) => {
  try {
    const { platformSlug } = req.params;
    const search = req.query.search || '';
    let query = `SELECT b.* FROM batches b 
      JOIN platforms p ON b.platform_id = p.id 
      WHERE p.slug = ? AND b.is_active = 1`;
    const params = [platformSlug];
    if (search) {
      query += ' AND b.name LIKE ?';
      params.push(`%${search}%`);
    }
    query += ' ORDER BY b.sort_order, b.name';
    const [batches] = await pool.query(query, params);
    return success(res, batches);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getBySlug = async (req, res) => {
  try {
    const { platformSlug, batchSlug } = req.params;
    const [batches] = await pool.query(
      `SELECT b.*, p.name as platform_name, p.slug as platform_slug 
       FROM batches b JOIN platforms p ON b.platform_id = p.id 
       WHERE p.slug = ? AND b.slug = ? AND b.is_active = 1`,
      [platformSlug, batchSlug]
    );
    if (!batches.length) return error(res, 'Batch not found', 404);
    return success(res, batches[0]);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getAll = async (req, res) => {
  try {
    const [batches] = await pool.query(
      `SELECT b.*, p.name as platform_name FROM batches b 
       JOIN platforms p ON b.platform_id = p.id ORDER BY b.created_at DESC`
    );
    return success(res, batches);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.create = async (req, res) => {
  try {
    const { platform_id, name, description, thumbnail, banner, overview, sort_order } = req.body;
    const slug = slugify(name);
    const [result] = await pool.query(
      'INSERT INTO batches (platform_id, name, slug, description, thumbnail, banner, overview, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [platform_id, name, slug, description, thumbnail, banner, overview, sort_order || 0]
    );
    return success(res, { id: result.insertId, slug }, 'Batch created', 201);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.update = async (req, res) => {
  try {
    const { name, description, thumbnail, banner, overview, is_active, sort_order } = req.body;
    const slug = name ? slugify(name) : undefined;
    await pool.query(
      `UPDATE batches SET name=COALESCE(?,name), slug=COALESCE(?,slug), description=COALESCE(?,description),
       thumbnail=COALESCE(?,thumbnail), banner=COALESCE(?,banner), overview=COALESCE(?,overview),
       is_active=COALESCE(?,is_active), sort_order=COALESCE(?,sort_order) WHERE id=?`,
      [name, slug, description, thumbnail, banner, overview, is_active, sort_order, req.params.id]
    );
    return success(res, null, 'Batch updated');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.remove = async (req, res) => {
  try {
    await pool.query('DELETE FROM batches WHERE id = ?', [req.params.id]);
    return success(res, null, 'Batch deleted');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getAnnouncements = async (req, res) => {
  try {
    const [items] = await pool.query(
      'SELECT * FROM announcements WHERE batch_id = ? AND is_active = 1 ORDER BY created_at DESC',
      [req.params.id]
    );
    return success(res, items);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getUpdates = async (req, res) => {
  try {
    const [items] = await pool.query(
      'SELECT * FROM batch_updates WHERE batch_id = ? AND is_active = 1 ORDER BY created_at DESC',
      [req.params.id]
    );
    return success(res, items);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.toggleFavourite = async (req, res) => {
  try {
    const { batchId } = req.params;
    const [existing] = await pool.query(
      'SELECT id FROM favourites WHERE user_id = ? AND batch_id = ?',
      [req.user.id, batchId]
    );
    if (existing.length) {
      await pool.query('DELETE FROM favourites WHERE user_id = ? AND batch_id = ?', [req.user.id, batchId]);
      return success(res, { favourited: false }, 'Removed from favourites');
    }
    await pool.query('INSERT INTO favourites (user_id, batch_id) VALUES (?, ?)', [req.user.id, batchId]);
    return success(res, { favourited: true }, 'Added to favourites');
  } catch (err) {
    return error(res, err.message, 500);
  }
};
