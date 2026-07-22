const pool = require('../config/database');
const { success, error } = require('../utils/helpers');

exports.search = async (req, res) => {
  try {
    const q = (req.query.q || '').trim();
    if (!q || q.length < 2) return success(res, { platforms: [], batches: [], subjects: [], chapters: [], lectures: [], pdfs: [], notes: [] });

    const like = `%${q}%`;
    const [platforms] = await pool.query(
      'SELECT id, name, slug, description, logo FROM platforms WHERE is_active=1 AND (name LIKE ? OR description LIKE ?) LIMIT 10',
      [like, like]
    );
    const [batches] = await pool.query(
      `SELECT b.id, b.name, b.slug, b.thumbnail, p.slug as platform_slug, p.name as platform_name
       FROM batches b JOIN platforms p ON b.platform_id=p.id
       WHERE b.is_active=1 AND (b.name LIKE ? OR b.description LIKE ?) LIMIT 10`,
      [like, like]
    );
    const [subjects] = await pool.query(
      `SELECT s.id, s.name, s.slug, b.slug as batch_slug, p.slug as platform_slug
       FROM subjects s JOIN batches b ON s.batch_id=b.id JOIN platforms p ON b.platform_id=p.id
       WHERE s.is_active=1 AND s.name LIKE ? LIMIT 10`,
      [like]
    );
    const [chapters] = await pool.query(
      `SELECT c.id, c.name, c.slug, s.slug as subject_slug, b.slug as batch_slug, p.slug as platform_slug
       FROM chapters c JOIN subjects s ON c.subject_id=s.id JOIN batches b ON s.batch_id=b.id JOIN platforms p ON b.platform_id=p.id
       WHERE c.is_active=1 AND c.name LIKE ? LIMIT 10`,
      [like]
    );
    const [lectures] = await pool.query(
      `SELECT l.id, l.title, l.slug, l.thumbnail, c.slug as chapter_slug, s.slug as subject_slug, b.slug as batch_slug, p.slug as platform_slug
       FROM lectures l JOIN chapters c ON l.chapter_id=c.id JOIN subjects s ON c.subject_id=s.id
       JOIN batches b ON s.batch_id=b.id JOIN platforms p ON b.platform_id=p.id
       WHERE l.is_active=1 AND l.title LIKE ? LIMIT 10`,
      [like]
    );
    const [pdfs] = await pool.query(
      `SELECT pd.id, pd.title, pd.file_path, c.slug as chapter_slug, s.slug as subject_slug, b.slug as batch_slug, p.slug as platform_slug
       FROM pdfs pd JOIN chapters c ON pd.chapter_id=c.id JOIN subjects s ON c.subject_id=s.id
       JOIN batches b ON s.batch_id=b.id JOIN platforms p ON b.platform_id=p.id
       WHERE pd.is_active=1 AND pd.title LIKE ? LIMIT 10`,
      [like]
    );
    const [notes] = await pool.query(
      `SELECT n.id, n.title, c.slug as chapter_slug, s.slug as subject_slug, b.slug as batch_slug, p.slug as platform_slug
       FROM notes n JOIN chapters c ON n.chapter_id=c.id JOIN subjects s ON c.subject_id=s.id
       JOIN batches b ON s.batch_id=b.id JOIN platforms p ON b.platform_id=p.id
       WHERE n.is_active=1 AND n.title LIKE ? LIMIT 10`,
      [like]
    );

    return success(res, { platforms, batches, subjects, chapters, lectures, pdfs, notes });
  } catch (err) {
    return error(res, err.message, 500);
  }
};
