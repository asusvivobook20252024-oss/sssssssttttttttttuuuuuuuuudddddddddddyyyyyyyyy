const pool = require('../config/database');
const { success, error, slugify } = require('../utils/helpers');

exports.getBySubject = async (req, res) => {
  try {
    const [chapters] = await pool.query(
      'SELECT * FROM chapters WHERE subject_id = ? AND is_active = 1 ORDER BY sort_order, name',
      [req.params.subjectId]
    );
    return success(res, chapters);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getBySlug = async (req, res) => {
  try {
    const { platformSlug, batchSlug, subjectSlug, chapterSlug } = req.params;
    const [chapters] = await pool.query(
      `SELECT c.*, s.name as subject_name, s.slug as subject_slug, b.name as batch_name, b.slug as batch_slug, p.name as platform_name, p.slug as platform_slug
       FROM chapters c JOIN subjects s ON c.subject_id = s.id JOIN batches b ON s.batch_id = b.id JOIN platforms p ON b.platform_id = p.id
       WHERE p.slug=? AND b.slug=? AND s.slug=? AND c.slug=? AND c.is_active=1`,
      [platformSlug, batchSlug, subjectSlug, chapterSlug]
    );
    if (!chapters.length) return error(res, 'Chapter not found', 404);

    const chapter = chapters[0];
    const [lectures] = await pool.query('SELECT * FROM lectures WHERE chapter_id = ? AND is_active = 1 ORDER BY sort_order', [chapter.id]);
    const [pdfs] = await pool.query('SELECT * FROM pdfs WHERE chapter_id = ? AND is_active = 1 ORDER BY sort_order', [chapter.id]);
    const [notes] = await pool.query('SELECT * FROM notes WHERE chapter_id = ? AND is_active = 1 ORDER BY sort_order', [chapter.id]);
    const [practiceSheets] = await pool.query('SELECT * FROM practice_sheets WHERE chapter_id = ? AND is_active = 1 ORDER BY sort_order', [chapter.id]);
    const [dpp] = await pool.query('SELECT * FROM dpp WHERE chapter_id = ? AND is_active = 1 ORDER BY sort_order', [chapter.id]);
    const [assignments] = await pool.query('SELECT * FROM assignments WHERE chapter_id = ? AND is_active = 1 ORDER BY sort_order', [chapter.id]);
    const [resources] = await pool.query('SELECT * FROM resources WHERE chapter_id = ? AND is_active = 1 ORDER BY sort_order', [chapter.id]);

    return success(res, { ...chapter, lectures, pdfs, notes, practice_sheets: practiceSheets, dpp, assignments, resources });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getAll = async (req, res) => {
  try {
    const [chapters] = await pool.query(
      `SELECT c.*, s.name as subject_name FROM chapters c JOIN subjects s ON c.subject_id = s.id ORDER BY c.created_at DESC`
    );
    return success(res, chapters);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.create = async (req, res) => {
  try {
    const { subject_id, name, description, sort_order } = req.body;
    const slug = slugify(name);
    const [result] = await pool.query(
      'INSERT INTO chapters (subject_id, name, slug, description, sort_order) VALUES (?, ?, ?, ?, ?)',
      [subject_id, name, slug, description, sort_order || 0]
    );
    return success(res, { id: result.insertId, slug }, 'Chapter created', 201);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.update = async (req, res) => {
  try {
    const { name, description, is_active, sort_order } = req.body;
    const slug = name ? slugify(name) : undefined;
    await pool.query(
      `UPDATE chapters SET name=COALESCE(?,name), slug=COALESCE(?,slug), description=COALESCE(?,description),
       is_active=COALESCE(?,is_active), sort_order=COALESCE(?,sort_order) WHERE id=?`,
      [name, slug, description, is_active, sort_order, req.params.id]
    );
    return success(res, null, 'Chapter updated');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.remove = async (req, res) => {
  try {
    await pool.query('DELETE FROM chapters WHERE id = ?', [req.params.id]);
    return success(res, null, 'Chapter deleted');
  } catch (err) {
    return error(res, err.message, 500);
  }
};
