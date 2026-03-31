const router = require('express').Router();
const c      = require('../controllers/productController');
const { protect, adminOnly } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/',             c.getProducts);
router.get('/featured',     c.getFeatured);
router.get('/new-arrivals', c.getNewArrivals);
router.get('/:id',          c.getProduct);
router.post('/:id/reviews', protect, c.addReview);
router.post('/',            protect, adminOnly, upload.array('images', 5), c.createProduct);
router.put('/:id',          protect, adminOnly, c.updateProduct);
router.delete('/:id',       protect, adminOnly, c.deleteProduct);

module.exports = router;
