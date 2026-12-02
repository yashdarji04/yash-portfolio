const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * Parse Cookie header into key-value pairs without extra dependencies.
 */
const parseCookies = (cookieHeader = '') => {
  const cookies = {};
  if (!cookieHeader) return cookies;
  cookieHeader.split(';').forEach((part) => {
    const idx = part.indexOf('=');
    if (idx === -1) return;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) cookies[key] = decodeURIComponent(val);
  });
  return cookies;
};

const protect = async (req, res, next) => {
  let token;

  // 1. Prefer HttpOnly session cookie
  const cookies = parseCookies(req.headers.cookie);
  if (cookies.admin_session) {
    token = cookies.admin_session;
  } else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    // 2. Fallback to Authorization Bearer header
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized, no session token' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id);
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'User not found' });
    }
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Session invalid or expired' });
  }
};

module.exports = { protect };
