const router = require('express').Router();
const c = require('../controllers/orderController');
const { protect, adminOnly } = require('../middleware/auth');

// /my and /admin must come BEFORE /:id
// POST /api/orders
// Accepts JSON body with order details: items (array of { product, name, image, color, price, quantity }), contactInfo (firstName, lastName, phone, email), shippingAddress (street, city, state, zipCode, country), paymentMethod, shippingMethod, shippingCost, subtotal, discount, couponCode, total
// Creates a new order with the authenticated user as the owner. User must be authenticated to place an order.
// GET /api/orders/my
// Retrieves the authenticated user's orders, sorted by most recent first. User must be authenticated to view their orders.
// GET /api/orders/:id
// Retrieves a specific order by ID. User can only access their own orders unless they are an admin. Returns 404 if order not found or 403 if not authorized.
// GET /api/orders/admin  (admin)
// Retrieves all orders for admin view, sorted by most recent first, with user details populated (firstName, lastName, email). Admin-only access.
// PUT /api/orders/:id/status  (admin)
// Accepts JSON body with field: status (pending, processing, shipped, delivered, cancelled). Updates the order's status. Admin-only access.
router.post('/',          protect, c.createOrder);
router.get('/my',         protect, c.getMyOrders);
// GET /api/orders/:id must come after /my and /admin to avoid conflicts
router.get('/admin',      protect, adminOnly, c.getAllOrders);
router.get('/:id',        protect, c.getOrder);
router.put('/:id/status', protect, adminOnly, c.updateStatus);

module.exports = router;
