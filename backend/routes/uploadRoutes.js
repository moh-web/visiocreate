const express = require('express');
const router = express.Router();
const {  singleUpload, multipleUpload} = require('../controllers/ulploadController');
const { protect, adminOnly } = require('../middleware/auth');
const upload = require('../middleware/upload');


router.post('/single', protect,  upload.single('image'), singleUpload);

router.post('/multiple', protect, adminOnly, upload.array('images', 5), multipleUpload);

module.exports = router;