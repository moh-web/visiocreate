const router = require('express').Router();
const c      = require('../controllers/blogController');
const { protect, adminOnly } = require('../middleware/auth');
const upload = require('../middleware/upload');
// GET /api/blog
// Supports query params: featured (true/false), page, limit
router.get('/',      c.getBlogs);
// GET /api/blog/:id
// Retrieves a single blog post by ID. Returns 404 if not found.
// No authentication required to view blogs, but only returns the blog if it exists. Admins can view all blogs, regular users can also view all blogs since there's no restriction on viewing.
router.get('/:id',   c.getBlog);
// POST /api/blog  (admin)
// Accepts multipart/form-data with optional image file and fields: title, content, isFeatured. Creates a new blog post with the authenticated user as the author. Admins can create blogs, regular users cannot access this endpoint.
// Admins can create blogs, regular users cannot access this endpoint. Image can be uploaded as a file or provided as a URL in the body.
router.post('/',     protect, adminOnly, upload.single('image'), c.createBlog);
// DELETE /api/blog/:id  (admin)
// Deletes a blog post by ID. Admins can delete blogs, regular users cannot access this endpoint.
router.delete('/:id', protect, adminOnly, c.deleteBlog);
// Note: No PUT /api/blog/:id endpoint for updating blogs in this implementation, but it can be added similarly to products if needed.

module.exports = router;
