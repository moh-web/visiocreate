// controllers/orderController.js

const Order = require('../models/Order');
const { orderSchema, validate } = require('../utils/validation');

// POST /api/orders
// Accepts JSON body with order details: items (array of { product, name, image, color, price, quantity }), contactInfo (firstName, lastName, phone, email), shippingAddress (street, city, state, zipCode, country), paymentMethod, shippingMethod, shippingCost, subtotal, discount, couponCode, total
async function createOrder(req, res, next) {
  try {
    const { error, value } = validate(orderSchema, req.body);
    if (error) return res.status(400).json({ message: error });

    const order = await Order.create({ ...value, user: req.user._id });
    res.status(201).json(order);
  } catch (err) {
    next(err);
  }
}

// GET /api/orders/my
// Retrieves the authenticated user's orders, sorted by most recent first
async function getMyOrders(req, res, next) {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    next(err);
  }
}

// GET /api/orders/:id
// Retrieves a specific order by ID. User can only access their own orders unless they are an admin.
async function getOrder(req, res, next) {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    if (order.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }
    res.json(order);
  } catch (err) {
    next(err);
  }
}

// GET /api/orders/admin  (admin)
// Retrieves all orders for admin view, sorted by most recent first, with user details populated (firstName, lastName, email)
async function getAllOrders(req, res, next) {
  try {
    // Admin can see all orders with user details populated
    // Populate user field with firstName, lastName, email for admin view
    const orders = await Order.find({}).populate('user', 'firstName lastName email').sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    next(err);
  }
}

// PUT /api/orders/:id/status  (admin)
// Accepts JSON body with field: status (pending, processing, shipped, delivered, cancelled). Updates the order's status.
// Admin can update order status to one of the allowed values. Regular users cannot access this endpoint.
async function updateStatus(req, res, next) {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (err) {
    next(err);
  }
}

module.exports = { createOrder, getMyOrders, getOrder, getAllOrders, updateStatus };
