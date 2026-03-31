// controllers/productController.js

const Product = require('../models/Product');
const { reviewSchema, validate } = require('../utils/validation');

// GET /api/products
// Supports query params: category, minPrice, maxPrice, sort (price_asc, price_desc, rating), search, page, limit
async function getProducts(req, res, next) {
  try {
    
    const { category, minPrice, maxPrice, sort, search } = req.query;
    
    const page  = Number(req.query.page)  || 1;
    
    const limit = Number(req.query.limit) || 12;
    
    const query = {};
// Only filter by category if it's provided and not "All Rooms"
    if (category && category !== 'All Rooms') query.category = category;
    // Filter by price range if minPrice or maxPrice is provided
    if (minPrice || maxPrice) {
      query.price = {};
      // Convert minPrice and maxPrice to numbers and add to query
      if (minPrice) query.price.$gte = Number(minPrice);
      // Only add maxPrice if it's greater than minPrice to avoid invalid range
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    // Search by name if search term is provided
    if (search) query.name = { $regex: search, $options: 'i' };
// Determine sort order based on sort query param
    const sortMap = { price_asc: { price: 1 }, price_desc: { price: -1 }, rating: { rating: -1 } };
    // Default sort by newest
    const sortObj = sortMap[sort] || { createdAt: -1 };

    const total    = await Product.countDocuments(query);
    const products = await Product.find(query).sort(sortObj).skip((page - 1) * limit).limit(limit);

    res.json({ products, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    next(err);
  }
}

// GET /api/products/featured
// Returns up to 8 featured products for homepage carousel
async function getFeatured(req, res,  next) {
  try {
    
    const products = await Product.find({ isFeatured: true }).limit(8);
    res.json(products);
  } catch (err) {
    next(err);
  }
}

// GET /api/products/new-arrivals
// Returns up to 5 newest products for homepage section
async function getNewArrivals(req, res, next) {
  try {
    const products = await Product.find({ isNew: true }).sort({ createdAt: -1 }).limit(5);
    res.json(products);
  } catch (err) {
    next(err);
  }
}

// GET /api/products/:id
// Returns detailed info for a single product by ID
async function getProduct(req, res,  next) {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    next(err);
  }
}

// POST /api/products  (admin)
// Accepts multipart/form-data with optional image uploads or image URLs in body, and fields: name, description, price, category, colors (array or JSON string), isFeatured, isNew
async function createProduct(req, res, next) {
  try {
    // Accept images as uploaded files OR as URL strings from body
    let images = [];
    if (req.files && req.files.length > 0) {
      images = req.files.map(f => '/uploads/' + f.filename);
    } else if (req.body.images) {
      // Support comma-separated URLs or JSON array
      images = Array.isArray(req.body.images) ? req.body.images : req.body.images.split(',').map(s => s.trim());
    }

    // Parse colors if sent as JSON string
    let colors = req.body.colors || [];
    if (typeof colors === 'string') {
      try { colors = JSON.parse(colors); } catch { colors = []; }
    }

    const product = await Product.create({ ...req.body, images, colors });
    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
}

// PUT /api/products/:id  (admin)
// Accepts JSON body with fields to update: name, description, price, category, colors (array), isFeatured, isNew. Does not handle image updates (can be done via separate endpoint if needed).
async function updateProduct(req, res, next) {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    next(err);
  }
}

// DELETE /api/products/:id  (admin)
// Deletes a product by ID
async function deleteProduct(req, res, next) {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted' });
  } catch (err) {
    next(err);
  }
}

// POST /api/products/:id/reviews
// Accepts JSON body with fields: rating (1-5), comment. User can only review a product once. After adding review, updates product's average rating.
async function addReview(req, res, next) {
  try {
    const { error, value } = validate(reviewSchema, req.body);
    if (error) return res.status(400).json({ message: error });
    // Check if product exists

    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
// Check if user already reviewed this product
    const already = product.reviews.find(r => r.user.toString() === req.user._id.toString());
    if (already) return res.status(400).json({ message: 'Already reviewed this product' });
    // Add review to product's reviews array
    product.reviews.unshift({
      user: req.user._id,
      name: req.user.firstName + ' ' + req.user.lastName,
      avatar: req.user.avatar,
      rating: value.rating,
      comment: value.comment,
    });
// Recalculate average rating
    product.calcAvgRating();
    await product.save();
    res.status(201).json({ message: 'Review added' });
  } catch (err) {
    next(err);
  }
}

module.exports = { getProducts, getFeatured, getNewArrivals, getProduct, createProduct, updateProduct, deleteProduct, addReview };
