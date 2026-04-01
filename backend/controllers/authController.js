// controllers/authController.js
// Register, Login, Get current user

const User = require('../models/User');
const { hashPassword, comparePassword } = require('../utils/bcrypt');
const { generateToken } = require('../utils/jwt');
const { registerSchema, loginSchema, validate } = require('../utils/validation');

// Format user data to send to client (never include password)
function formatUser(user, token) {
  return {
    _id: user._id, firstName: user.firstName, lastName: user.lastName,
    displayName: user.displayName, email: user.email, avatar: user.avatar,
    role: user.role, address: user.address, token,
  };
}

// POST /api/auth/register
// Accepts JSON body with fields: firstName, lastName, email, password. Creates a new user and returns the user data along with a JWT token.
async function register(req, res, next) {
  try {
    const { error, value } = validate(registerSchema, req.body);
    if (error) return res.status(400).json({ message: error });

    const exists = await User.findOne({ email: value.email });
    if (exists) return res.status(400).json({ message: 'Email already registered' });

    // Hash password using separate bcrypt utility
    const hashed = await hashPassword(value.password);
    const user = await User.create({ ...value, password: hashed });

    res.status(201).json(formatUser(user, generateToken(user._id)));
  } catch (err) {
    next(err);
  }
}

// POST /api/auth/login
async function login(req, res, next) {
  try {
    const { error, value } = validate(loginSchema, req.body);
    if (error) return res.status(400).json({ message: error });

    const user = await User.findOne({ email: value.email });
    if (!user) return res.status(401).json({ message: 'No account with this email' });

    const isMatch = await comparePassword(value.password, user.password);
    if (!isMatch) return res.status(401).json({ message: 'Incorrect password' });

    res.json(formatUser(user, generateToken(user._id)));
  } catch (err) {
    next(err);
  }
}

// GET /api/auth/me
// Retrieves the authenticated user's data based on the provided JWT token in the Authorization header. User must be authenticated to access this endpoint.
async function getMe(req, res, next) {
  res.json(req.user);
}

module.exports = { register, login, getMe };
