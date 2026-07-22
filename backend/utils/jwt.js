const jwt = require('jsonwebtoken');
const config = require('../config');

const generateToken = (user) =>
  jwt.sign(
    { id: user.id, email: user.email, role: user.role, name: user.name },
    config.jwtSecret,
    { expiresIn: config.jwtExpiresIn }
  );

const verifyToken = (token) => jwt.verify(token, config.jwtSecret);

module.exports = { generateToken, verifyToken };
