const { verifyToken } = require('../utils/jwt');
const { error } = require('../utils/helpers');

const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : req.cookies?.token;

  if (!token) {
    return error(res, 'Authentication required', 401);
  }

  try {
    req.user = verifyToken(token);
    next();
  } catch {
    return error(res, 'Invalid or expired token', 401);
  }
};

const optionalAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;
  if (token) {
    try {
      req.user = verifyToken(token);
    } catch {
      req.user = null;
    }
  }
  next();
};

const authorize = (...roles) => (req, res, next) => {
  if (!req.user) return error(res, 'Authentication required', 401);
  if (!roles.includes(req.user.role)) return error(res, 'Access denied', 403);
  next();
};

module.exports = { authenticate, optionalAuth, authorize };
