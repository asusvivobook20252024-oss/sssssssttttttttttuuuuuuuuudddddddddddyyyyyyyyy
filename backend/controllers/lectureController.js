const pool = require('../config/database');
const { success, error, slugify } = require('../utils/helpers');

exports.getByChapter = async (req, res) => {
  try {
    const [lectures] = await pool.query(
      'SELECT * FROM lectures WHERE chapter_id = ? AND is_active = 1 ORDER BY sort_order, title',
      [req.params.chapterId]
    );
    return success(res, lectures);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getById = async (req, res) => {
  try {
    const [lectures] = await pool.query(
      `SELECT l.*, c.name as chapter_name, c.slug as chapter_slug, s.name as subject_name, s.slug as subject_slug,
       b.name as batch_name, b.slug as batch_slug, p.name as platform_name, p.slug as platform_slug
       FROM lectures l JOIN chapters c ON l.chapter_id = c.id JOIN subjects s ON c.subject_id = s.id
       JOIN batches b ON s.batch_id = b.id JOIN platforms p ON b.platform_id = p.id
       WHERE l.id = ? AND l.is_active = 1`,
      [req.params.id]
    );
    if (!lectures.length) return error(res, 'Lecture not found', 404);

    const lecture = lectures[0];
    const [allLectures] = await pool.query(
      'SELECT id, title, slug, sort_order FROM lectures WHERE chapter_id = ? AND is_active = 1 ORDER BY sort_order',
      [lecture.chapter_id]
    );
    const idx = allLectures.findIndex((l) => l.id === lecture.id);
    lecture.prev = idx > 0 ? allLectures[idx - 1] : null;
    lecture.next = idx < allLectures.length - 1 ? allLectures[idx + 1] : null;

    if (req.user) {
      const [progress] = await pool.query(
        'SELECT progress_seconds, completed FROM video_progress WHERE user_id = ? AND lecture_id = ?',
        [req.user.id, lecture.id]
      );
      lecture.progress = progress[0] || { progress_seconds: 0, completed: 0 };
    }

    return success(res, lecture);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.create = async (req, res) => {
  try {
    const { chapter_id, title, description, video_url, video_path, duration, thumbnail, sort_order } = req.body;
    const slug = slugify(title);
    const [result] = await pool.query(
      'INSERT INTO lectures (chapter_id, title, slug, description, video_url, video_path, duration, thumbnail, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [chapter_id, title, slug, description, video_url, video_path, duration || 0, thumbnail, sort_order || 0]
    );
    return success(res, { id: result.insertId, slug }, 'Lecture created', 201);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.update = async (req, res) => {
  try {
    const { title, description, video_url, video_path, duration, thumbnail, is_active, sort_order } = req.body;
    const slug = title ? slugify(title) : undefined;
    await pool.query(
      `UPDATE lectures SET title=COALESCE(?,title), slug=COALESCE(?,slug), description=COALESCE(?,description),
       video_url=COALESCE(?,video_url), video_path=COALESCE(?,video_path), duration=COALESCE(?,duration),
       thumbnail=COALESCE(?,thumbnail), is_active=COALESCE(?,is_active), sort_order=COALESCE(?,sort_order) WHERE id=?`,
      [title, slug, description, video_url, video_path, duration, thumbnail, is_active, sort_order, req.params.id]
    );
    return success(res, null, 'Lecture updated');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.remove = async (req, res) => {
  try {
    await pool.query('DELETE FROM lectures WHERE id = ?', [req.params.id]);
    return success(res, null, 'Lecture deleted');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.saveProgress = async (req, res) => {
  try {
    const { lectureId } = req.params;
    const { progress_seconds, completed } = req.body;
    await pool.query(
      `INSERT INTO video_progress (user_id, lecture_id, progress_seconds, completed) VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE progress_seconds = VALUES(progress_seconds), completed = VALUES(completed)`,
      [req.user.id, lectureId, progress_seconds || 0, completed ? 1 : 0]
    );
    return success(res, null, 'Progress saved');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getAll = async (req, res) => {
  try {
    const [lectures] = await pool.query(
      `SELECT l.*, c.name as chapter_name FROM lectures l JOIN chapters c ON l.chapter_id = c.id ORDER BY l.created_at DESC`
    );
    return success(res, lectures);
  } catch (err) {
    return error(res, err.message, 500);
  }
};
