// middleware/auth.js
// Protect routes - verify JWT token

const User = require('../models/User');
const { verifyToken } = require('../utils/jwt');

// Require login
async function protect(req, res, next) {
  // Check for Bearer token in Authorization header
  const header = req.headers.authorization;
  // If no token or not Bearer, return 401 Unauthorized

  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Not authorized, please login' });
  }

  const token = header.split(' ')[1];

  try { 
    const decoded = verifyToken(token);
    req.user = await User.findById(decoded.id).select('-password');
    if (!req.user) return res.status(401).json({ message: 'User not found' });
    next();
  } catch {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
}

// Require admin role
// Admin-only access to certain routes. Regular users will receive 403 Forbidden if they try to access these routes.
function adminOnly(req, res, next) {
  if (req.user && req.user.role === 'admin') return next();
  return res.status(403).json({ message: 'Admin access required' });
}

module.exports = { protect, adminOnly };
