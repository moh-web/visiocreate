// controllers/userController.js

const User = require('../models/User');
const { hashPassword, comparePassword } = require('../utils/bcrypt');

// PUT /api/users/profile
// Accepts multipart/form-data with optional avatar image and fields: firstName, lastName, displayName, email, address
async function updateProfile(req, res, next) {
  try {
    const update = {};
    const allowed = ['firstName', 'lastName', 'displayName', 'email', 'address'];
    // Only update fields that are provided in the request body
    allowed.forEach(k => { if (req.body[k] !== undefined) update[k] = req.body[k]; });
    if (req.file) update.avatar = '/uploads/' + req.file.filename;
    // Check if email is changing and already exists
    // 
    const user = await User.findByIdAndUpdate(req.user._id, { $set: update }, { new: true }).select('-password');
    res.json(user);
  } catch (err) {
    next(err);
  }
}

// PUT /api/users/change-password
//
async function changePassword(req, res, next) {
  try {
    const { oldPassword, newPassword } = req.body;
    if (!oldPassword || !newPassword) return res.status(400).json({ message: 'Both passwords required' });
    if (newPassword.length < 6) return res.status(400).json({ message: 'Min 6 characters' });

    const user = await User.findById(req.user._id);
    const ok   = await comparePassword(oldPassword, user.password);
    if (!ok) return res.status(400).json({ message: 'Current password is incorrect' });

    user.password = await hashPassword(newPassword);
    await user.save();
    res.json({ message: 'Password changed' });
  } catch (err) {
    next(err);
  }
}

// POST /api/users/wishlist/:productId  (toggle)
// Toggles product in user's wishlist. If product is already in wishlist, it will be removed; otherwise, it will be added.
async function toggleWishlist(req, res, next) {
  try {
    const user = await User.findById(req.user._id);
    const pid  = req.params.productId;
    const idx  = user.wishlist.findIndex(id => id.toString() === pid);
    // If product is already in wishlist, remove it; otherwise, add it
    if (idx !== -1) user.wishlist.splice(idx, 1);
    else          user.wishlist.push(pid);
    await user.save();
    res.json({ wishlist: user.wishlist, added: idx === -1 });
  } catch (err) {
    next(err);
  }
}

// GET /api/users/wishlist
// Retrieves the user's wishlist with populated product details (name, price, images, rating, discount)
async function getWishlist(req, res, next) {
  try {
    const user = await User.findById(req.user._id).populate('wishlist', 'name price images rating discount');
    res.json(user.wishlist || []);
  } catch (err) {
    next(err);
  }
}

module.exports = { updateProfile, changePassword, toggleWishlist, getWishlist };
