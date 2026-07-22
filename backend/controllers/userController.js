const pool = require('../config/database');
const { success, error } = require('../utils/helpers');

exports.getDashboard = async (req, res) => {
  try {
    const [progress] = await pool.query(
      `SELECT vp.*, l.title, l.thumbnail, l.slug as lecture_slug, c.slug as chapter_slug, s.slug as subject_slug, b.slug as batch_slug, p.slug as platform_slug
       FROM video_progress vp JOIN lectures l ON vp.lecture_id=l.id JOIN chapters c ON l.chapter_id=c.id
       JOIN subjects s ON c.subject_id=s.id JOIN batches b ON s.batch_id=b.id JOIN platforms p ON b.platform_id=p.id
       WHERE vp.user_id=? AND vp.completed=0 ORDER BY vp.updated_at DESC LIMIT 10`,
      [req.user.id]
    );
    const [favourites] = await pool.query(
      `SELECT b.*, p.slug as platform_slug, p.name as platform_name FROM favourites f
       JOIN batches b ON f.batch_id=b.id JOIN platforms p ON b.platform_id=p.id WHERE f.user_id=?`,
      [req.user.id]
    );
    const [[downloadCount]] = await pool.query('SELECT COUNT(*) as count FROM download_history WHERE user_id=?', [req.user.id]);
    const [[bookmarkCount]] = await pool.query('SELECT COUNT(*) as count FROM bookmarks WHERE user_id=?', [req.user.id]);
    const [[unreadNotifs]] = await pool.query(
      'SELECT COUNT(*) as count FROM notifications WHERE (user_id=? OR is_global=1) AND is_read=0',
      [req.user.id]
    );
    return success(res, { continueLearning: progress, favourites, stats: { downloads: downloadCount.count, bookmarks: bookmarkCount.count, unreadNotifications: unreadNotifs.count } });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getBookmarks = async (req, res) => {
  try {
    const [bookmarks] = await pool.query('SELECT * FROM bookmarks WHERE user_id = ? ORDER BY created_at DESC', [req.user.id]);
    return success(res, bookmarks);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.toggleBookmark = async (req, res) => {
  try {
    const { resource_type, resource_id } = req.body;
    const [existing] = await pool.query(
      'SELECT id FROM bookmarks WHERE user_id=? AND resource_type=? AND resource_id=?',
      [req.user.id, resource_type, resource_id]
    );
    if (existing.length) {
      await pool.query('DELETE FROM bookmarks WHERE id=?', [existing[0].id]);
      return success(res, { bookmarked: false });
    }
    await pool.query('INSERT INTO bookmarks (user_id, resource_type, resource_id) VALUES (?, ?, ?)', [
      req.user.id, resource_type, resource_id,
    ]);
    return success(res, { bookmarked: true });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getFavourites = async (req, res) => {
  try {
    const [favourites] = await pool.query(
      `SELECT b.*, p.slug as platform_slug FROM favourites f JOIN batches b ON f.batch_id=b.id JOIN platforms p ON b.platform_id=p.id WHERE f.user_id=?`,
      [req.user.id]
    );
    return success(res, favourites);
  } catch (err) {
    return error(res, err.message, 500);
  }
};
