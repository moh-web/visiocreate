// controllers/blogController.js

const Blog = require('../models/Blog');

// GET /api/blog
// Supports query params: featured (true/false), page, limit
async function getBlogs(req, res, next) {
  try {
    const page     = Number(req.query.page)  || 1;
    const limit    = Number(req.query.limit) || 9;
    const query    = req.query.featured === 'true' ? { isFeatured: true } : {};
    const total    = await Blog.countDocuments(query);
    const blogs    = await Blog.find(query).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit);
    res.json({ blogs, total });
  } catch (err) {
    next(err);
  }
}

// GET /api/blog/:id
// Retrieves a single blog post by ID. Returns 404 if not found.
// No authentication required to view blogs, but only returns the blog if it exists. Admins can view all blogs, regular users can also view all blogs since there's no restriction on viewing.
async function getBlog(req, res, next) {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Not found' });
    res.json(blog);
  } catch (err) {
    next(err);
  }
}

// POST /api/blog  (admin)
// Accepts multipart/form-data with optional image file and fields: title, content, isFeatured. Creates a new blog post with the authenticated user as the author. Admins can create blogs, regular users cannot access this endpoint.
// Admins can create blogs, regular users cannot access this endpoint. Image can be uploaded as a file or provided as a URL in the body.
async function createBlog(req, res, next) {
  try {
    // Accept image as uploaded file or as URL string from body
    const image = req.file ? '/uploads/' + req.file.filename : (req.body.imageUrl || '');
    // Create blog post with authenticated user as author and store author's name for easy access. Admins can create blogs, regular users cannot access this endpoint.
    const blog  = await Blog.create({ ...req.body, image, author: req.user._id, authorName: req.user.firstName + ' ' + req.user.lastName });
    res.status(201).json(blog);
  } catch (err) {
    next(err);
  }
}

// DELETE /api/blog/:id  (admin)
// Deletes a blog post by ID. Admins can delete blogs, regular users cannot access this endpoint.
async function deleteBlog(req, res, next) {
  try {
    await Blog.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    next(err);
  }
}

module.exports = { getBlogs, getBlog, createBlog, deleteBlog };
