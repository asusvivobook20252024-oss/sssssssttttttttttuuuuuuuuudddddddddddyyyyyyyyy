const bcrypt = require('bcryptjs');
const pool = require('../config/database');
const { generateToken } = require('../utils/jwt');
const { success, error } = require('../utils/helpers');
const { logActivity } = require('../middleware/activityLogger');

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return error(res, 'All fields are required');
    if (password.length < 6) return error(res, 'Password must be at least 6 characters');

    const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length) return error(res, 'Email already registered');

    const hash = await bcrypt.hash(password, 12);
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000);

    const [result] = await pool.query(
      'INSERT INTO users (name, email, password, otp_code, otp_expires) VALUES (?, ?, ?, ?, ?)',
      [name, email, hash, otp, otpExpires]
    );

    const user = { id: result.insertId, name, email, role: 'user' };
    const token = generateToken(user);

    await logActivity(result.insertId, 'register', 'user', result.insertId, null, req.ip);
    return success(res, { token, user: { ...user, email_verified: false }, otp_sent: true }, 'Registration successful', 201);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return error(res, 'Email and password required');

    const [users] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    if (!users.length) return error(res, 'Invalid credentials', 401);

    const user = users[0];
    if (!user.is_active) return error(res, 'Account deactivated', 403);

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return error(res, 'Invalid credentials', 401);

    await pool.query('UPDATE users SET last_login = NOW() WHERE id = ?', [user.id]);
    await logActivity(user.id, 'login', 'user', user.id, null, req.ip);

    const token = generateToken(user);
    const { password: _, otp_code, ...safeUser } = user;
    return success(res, { token, user: safeUser }, 'Login successful');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const [users] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
    if (!users.length) return success(res, null, 'If email exists, OTP has been sent');

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    await pool.query(
      'UPDATE users SET otp_code = ?, otp_expires = DATE_ADD(NOW(), INTERVAL 10 MINUTE) WHERE email = ?',
      [otp, email]
    );
    return success(res, { otp_sent: true }, 'OTP sent to your email');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;
    const [users] = await pool.query(
      'SELECT id FROM users WHERE email = ? AND otp_code = ? AND otp_expires > NOW()',
      [email, otp]
    );
    if (!users.length) return error(res, 'Invalid or expired OTP');

    const hash = await bcrypt.hash(newPassword, 12);
    await pool.query('UPDATE users SET password = ?, otp_code = NULL WHERE email = ?', [hash, email]);
    return success(res, null, 'Password reset successful');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.verifyEmail = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const [users] = await pool.query(
      'SELECT id FROM users WHERE email = ? AND otp_code = ? AND otp_expires > NOW()',
      [email, otp]
    );
    if (!users.length) return error(res, 'Invalid or expired OTP');

    await pool.query('UPDATE users SET email_verified = 1, otp_code = NULL WHERE email = ?', [email]);
    return success(res, null, 'Email verified successfully');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getProfile = async (req, res) => {
  try {
    const [users] = await pool.query(
      'SELECT id, name, email, avatar, role, email_verified, created_at, last_login FROM users WHERE id = ?',
      [req.user.id]
    );
    if (!users.length) return error(res, 'User not found', 404);
    return success(res, users[0]);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { name, avatar } = req.body;
    await pool.query('UPDATE users SET name = COALESCE(?, name), avatar = COALESCE(?, avatar) WHERE id = ?', [
      name, avatar, req.user.id,
    ]);
    return success(res, null, 'Profile updated');
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const [users] = await pool.query('SELECT password FROM users WHERE id = ?', [req.user.id]);
    const valid = await bcrypt.compare(currentPassword, users[0].password);
    if (!valid) return error(res, 'Current password incorrect');

    const hash = await bcrypt.hash(newPassword, 12);
    await pool.query('UPDATE users SET password = ? WHERE id = ?', [hash, req.user.id]);
    return success(res, null, 'Password changed');
  } catch (err) {
    return error(res, err.message, 500);
  }
};
