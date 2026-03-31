// server.js - Express entry point

const express  = require('express');
const mongoose = require('mongoose');
const cors     = require('cors');
const morgan   = require('morgan');
const dotenv   = require('dotenv');
const path     = require('path');

dotenv.config({ path: './.env' });

const app = express();

// Middleware
// CORS with credentials for frontend at localhost:3000
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
// For parsing application/json
app.use(express.json());
// For parsing application/x-www-form-urlencoded (e.g. form submissions)
// app.use(express.urlencoded({ extended: true }));
// For logging HTTP requests in development
app.use(morgan('dev'));
// Serve static files from uploads directory (for product images, avatars, etc.)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth',     require('./routes/authRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/orders',   require('./routes/orderRoutes'));
app.use('/api/users',    require('./routes/userRoutes'));
app.use('/api/blog',     require('./routes/blogRoutes'));
app.use('/api/upload',   require('./routes/uploadRoutes'));

// Global error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({ message: err.message || 'Server Error' });
});

// Connect DB then start server
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected');})
  .catch(err => console.error(' DB Error:', err.message));



    app.listen(5000, () =>
      console.log(`✅ Server: http://localhost:${process.env.PORT || 5000}`)
    );
  
