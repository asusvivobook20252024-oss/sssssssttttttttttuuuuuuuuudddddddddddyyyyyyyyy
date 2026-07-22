const pool = require('../config/database');
const { success, error } = require('../utils/helpers');

const contentTypes = {
  pdfs: { table: 'pdfs', fields: ['chapter_id', 'title', 'file_path', 'file_size', 'sort_order'] },
  notes: { table: 'notes', fields: ['chapter_id', 'title', 'content', 'file_path', 'note_type', 'sort_order'] },
  practice_sheets: { table: 'practice_sheets', fields: ['chapter_id', 'title', 'file_path', 'file_size', 'sort_order'] },
  dpp: { table: 'dpp', fields: ['chapter_id', 'title', 'file_path', 'file_size', 'sort_order'] },
  assignments: { table: 'assignments', fields: ['chapter_id', 'title', 'file_path', 'file_size', 'sort_order'] },
  resources: { table: 'resources', fields: ['chapter_id', 'title', 'resource_type', 'file_path', 'file_size', 'sort_order'] },
  announcements: { table: 'announcements', fields: ['batch_id', 'title', 'content'] },
  batch_updates: { table: 'batch_updates', fields: ['batch_id', 'title', 'content'] },
};

exports.create = async (req, res) => {
  try {
    const { type } = req.params;
    const config = contentTypes[type];
    if (!config) return error(res, 'Invalid content type');

    const data = req.body;
    const file = req.file;
    if (file) {
      data.file_path = `/uploads/${req.params.type || 'general'}/${file.filename}`;
      data.file_size = file.size;
    }
    if (data.chapter_id) data.chapter_id = parseInt(data.chapter_id);
    if (data.batch_id) data.batch_id = parseInt(data.batch_id);

    const values = config.fields.map((f) => data[f] ?? null);
    const placeholders = config.fields.map(() => '?').join(', ');
    const [result] = await pool.query(
      `INSERT INTO ${config.table} (${config.fields.join(', ')}) VALUES (${placeholders})`,
      values
    );
    return success(res, { id: result.insertId }, `${type} created`, 201);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.update = async (req, res) => {
  try {
    const { type, id } = req.params;
    const config = contentTypes[type];
    if (!config) return error(res, 'Invalid content type');

    const data = req.body;
    if (req.file) {
      data.file_path = `/uploads/${type}/${req.file.filename}`;
      data.file_size = req.file.size;
    }

    const sets = Object.keys(data).map((k) => `${k} = ?`).join(', ');
    const values = [...Object.values(data), id];
    await pool.query(`UPDATE ${config.table} SET ${sets} WHERE id = ?`, values);
    return success(res, null, 'Updated');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.remove = async (req, res) => {
  try {
    const { type, id } = req.params;
    const config = contentTypes[type];
    if (!config) return error(res, 'Invalid content type');
    await pool.query(`DELETE FROM ${config.table} WHERE id = ?`, [id]);
    return success(res, null, 'Deleted');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getById = async (req, res) => {
  try {
    const { type, id } = req.params;
    const config = contentTypes[type];
    if (!config) return error(res, 'Invalid content type');
    const [items] = await pool.query(`SELECT * FROM ${config.table} WHERE id = ?`, [id]);
    if (!items.length) return error(res, 'Not found', 404);
    return success(res, items[0]);
  } catch (err) {
    return error(res, err.message, 500);
  }
};
