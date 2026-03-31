const router = require('express').Router();
const c      = require('../controllers/userController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');
// PUT /api/users/profile
// Accepts multipart/form-data with optional avatar image file and fields: firstName, lastName, email. Updates the authenticated user's profile. User must be authenticated to access this endpoint. Avatar can be uploaded as a file or provided as a URL in the body.
router.put('/profile',              protect, upload.single('avatar'), c.updateProfile);
router.put('/change-password',      protect, c.changePassword);
router.get('/wishlist',             protect, c.getWishlist);
router.post('/wishlist/:productId', protect, c.toggleWishlist);

module.exports = router;
