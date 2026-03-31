const router = require('express').Router();

const { register, login, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/auth');
// POST /api/auth/register
// Accepts JSON body with fields: firstName, lastName, email, password. Creates a new user and returns the user data along with a JWT token.
// POST /api/auth/login
// Accepts JSON body with fields: email, password. Authenticates the user and returns the user data along with a JWT token.
// GET /api/auth/me
// Retrieves the authenticated user's data based on the provided JWT token in the Authorization header. User must be authenticated to access this endpoint.
router.post('/register',  register);
router.post('/login',protect,    login);
router.get('/me',        protect, getMe);

module.exports = router;
