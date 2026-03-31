// seed.js - Run: node seed.js
require('dotenv').config();
const mongoose = require('mongoose');
const { hashPassword } = require('./utils/bcrypt');

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected');

  // Drop existing collections
  for (const col of ['users', 'products', 'orders', 'blogs']) {
    try { await mongoose.connection.db.dropCollection(col); } catch {}
  }

  const User    = require('./models/User');
  const Product = require('./models/Product');
  const Blog    = require('./models/Blog');
  const Order   = require('./models/Order');
  
  

  console.log('✅ Orders seeded');
 

  // Users
  const adminPw = await hashPassword('admin123');
  const userPw  = await hashPassword('user123');
 const userItems = [{ firstName: 'Sofia', lastName: 'Havertz', email: 'sofia@example.com', password: userPw, role: 'user' ,avatar: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600&q=80', address: { street: '456 Elm St', city: 'Othertown', state: 'NY', zipCode: '54321', country: 'USA' } },
    { firstName: 'Liam', lastName: 'Smith', email: "liam45@gmail.com", password: userPw, role: 'user' ,avatar: 'https://images.unsplash.com/photo-1507003090528-6c947c4e6a1f?w=600&q=80', address: { street: '789 Oak St', city: 'texasTown', state: 'TX', zipCode: '67890', country: 'USA' } },
    { firstName: 'Olivia', lastName: 'Johnson', email: "olivia458@yahoo.com", password: userPw, role: 'user' ,avatar: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600&q=80', address: { street: '321 Pine St', city: 'Smalltown', state: 'FL', zipCode: '98765', country: 'USA' } }] 
  const admin = await User.create({ firstName: 'Admin', lastName: 'VisioCreate', email: 'admin@visiocreate.com', password: adminPw, role: 'admin' });
  await User.insertMany(userItems);
  console.log('✅ Users seeded  |  admin@visiocreate.com / admin123');

  // Products with real Unsplash image URLs
  const productItems = [
    {
      name: 'Loveseat Sofa', description: 'Compact and elegant loveseat for cozy living spaces.', price: 199, originalPrice: 400, discount: 50,
      category: 'Living Room', isNew: true, isFeatured: true, sku: 'LS001', measurements: '60×32×30"', stock: 10, rating: 4.5, numReviews: 8,
      images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80'],
      colors: [{ name: 'Gray', hex: '#9ca3af' }, { name: 'Beige', hex: '#d4c5a9' }],
    },
    {
      name: 'Luxury Sofa', description: 'Premium sofa with deep cushioning and solid hardwood legs.', price: 299, originalPrice: 500, discount: 50,
      category: 'Living Room', isNew: true, isFeatured: true, sku: 'LS002', measurements: '84×36×32"', stock: 5, rating: 5, numReviews: 12,
      images: ['https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600&q=80'],
      colors: [{ name: 'Beige', hex: '#d4c5a9' }, { name: 'White', hex: '#f5f5f5' }],
    },
    {
      name: 'Table Lamp', description: 'Modern mushroom-shaped lamp with warm ambient lighting.', price: 19, originalPrice: 38, discount: 50,
      category: 'Living Room', isNew: true, sku: 'TL001', stock: 25, rating: 4, numReviews: 5,
      images: ['https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80'],
      colors: [{ name: 'White', hex: '#f5f5f5' }, { name: 'Black', hex: '#1a1a1a' }],
    },
    {
      name: 'Black Tray Table', description: 'Minimalist metal tray side table. Removable tray top.', price: 19.99, originalPrice: 39.99, discount: 50,
      category: 'Living Room', isNew: true, isFeatured: false, sku: 'BT001', stock: 30, rating: 4.5, numReviews: 11,
      images: ['https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?w=600&q=80'],
      colors: [{ name: 'Black', hex: '#1a1a1a' }, { name: 'Red', hex: '#cc3333' }, { name: 'White', hex: '#f5f5f5' }],
    },
    {
      name: 'Bamboo Basket', description: 'Handwoven natural bamboo storage basket.', price: 24.99, originalPrice: 49.99, discount: 50,
      category: 'Living Room', isNew: true, sku: 'BB001', stock: 40, rating: 5, numReviews: 14,
      images: ['https://images.unsplash.com/photo-1544816565-aa8c1166648f?w=600&q=80'],
    },
    {
      name: 'Table Lamp Gold', description: 'Glass globe lamp with brushed gold base.', price: 39.99, originalPrice: 79.99, discount: 50,
      category: 'Living Room', isNew: true, isFeatured: true, sku: 'TLG001', stock: 20, rating: 4.5, numReviews: 8,
      images: ['https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80'],
      colors: [{ name: 'Gold', hex: '#c8a000' }, { name: 'Silver', hex: '#a0a0a0' }],
    },
    {
      name: 'Cozy Sofa', description: 'Two-seater sofa with solid wood tapered legs.', price: 299,
      category: 'Living Room', isNew: true, isFeatured: true, sku: 'CS001', stock: 8, rating: 4.5, numReviews: 9,
      images: ['https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=600&q=80'],
      colors: [{ name: 'Cream', hex: '#ede8dc' }, { name: 'Gray', hex: '#a8a8a8' }],
    },
    {
      name: 'White Drawer Unit', description: '5-drawer unit with smooth-glide mechanisms.', price: 89.99,
      category: 'Living Room', isNew: true, sku: 'WD001', stock: 15, rating: 5, numReviews: 6,
      images: ['https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80'],
    },
    {
      name: 'Light Beige Pillow', description: 'Soft woven pillow cover in neutral beige.', price: 3.99,
      category: 'Living Room', isNew: true, sku: 'P001', stock: 100, rating: 4, numReviews: 3,
      images: ['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80'],
    },
    {
      name: 'Bedside Drawer', description: 'White bedside cabinet with soft-close drawers.', price: 49.99, originalPrice: 89.99, discount: 44,
      category: 'Bedroom', isNew: true, isFeatured: true, sku: 'BD001', measurements: '16×12×24"', stock: 20, rating: 4.5, numReviews: 7,
      images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80'],
    },
    {
      name: 'Platform Bed Frame', description: 'Low-profile bed frame with padded linen headboard.', price: 399, originalPrice: 699, discount: 43,
      category: 'Bedroom', isNew: true, isFeatured: true, sku: 'BF001', measurements: 'Queen: 60×80"', stock: 6, rating: 5, numReviews: 10,
      images: ['https://images.unsplash.com/photo-1505693314120-0d443867891c?w=600&q=80'],
    },
    {
      name: 'Classic Toaster', description: 'Retro 4-slice stainless steel toaster.', price: 224.99, originalPrice: 399.99, discount: 44,
      category: 'Kitchen', isNew: true, sku: 'T001', stock: 15, rating: 4, numReviews: 6,
      images: ['https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80'],
    },
   {name: "modern kitchen faucet", description: "Sleek pull-down sprayer faucet in matte black.", price: 129.99, originalPrice: 259.99, discount: 50, category: "Kitchen", isNew: true, sku: "KF001", stock: 15, rating: 4.5, numReviews: 9, images: ["https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=600&q=80"]},
   {name: "kitchen island cart", description: "Mobile kitchen island with butcher block top.", price: 299.99, originalPrice: 599.99, discount: 50, category: "Kitchen", isNew: true, sku: "KIC001", stock: 5, rating: 4, numReviews: 4, images: ["https://images.unsplash.com/photo-1505693314120-0d443867891c?w=600&q=80"]},
   
    {name: "keliopatra bathroom sink", description: "Elegant vessel sink with sleek faucet.", price: 149.99, originalPrice: 299.99, discount: 50, category: "Bathroom", isNew: true, sku: "BS001", stock: 10, rating: 4.5, numReviews: 8, images: ["https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=600&q=80"]},
    {name: "modern bathroom mirror", description: "Round LED mirror with anti-fog feature.", price: 89.99, originalPrice: 179.99, discount: 50, category: "Bathroom", isNew: true, sku: "BM001", stock: 20, rating: 4, numReviews: 5, images: ["https://images.unsplash.com/photo-1505693314120-0d443867891c?w=600&q=80"]},
    {name: "luxury bathroom faucet", description: "Brushed gold waterfall faucet.", price: 129.99, originalPrice: 259.99, discount: 50, category: "Bathroom", isNew: true, sku: "BF002", stock: 15, rating: 5, numReviews: 10, images: ["https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80"]},
    {name: "Outdoor Dining Set", description: "Weather-resistant rattan dining set for 4.", price: 499.99, originalPrice: 999.99, discount: 50, category: "Outdoor", isNew: true, sku: "ODS001", stock: 5, rating: 4.5, numReviews: 12, images: ["https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=600&q=80"]},
    {name: "Garden Lounge Chair", description: "Comfortable rattan lounge chair for outdoor relaxation.", price: 199.99, originalPrice: 399.99, discount: 50, category: "Outdoor", isNew: true, sku: "GLC001", stock: 10, rating: 4, numReviews: 7, images: ["https://images.unsplash.com/photo-1505693314120-0d443867891c?w=600&q=80"]},
    {name: "Outdoor Coffee Table", description: "Stylish rattan coffee table for outdoor spaces.", price: 149.99, originalPrice: 299.99, discount: 50, category: "Outdoor", isNew: true, sku: "OCT001", stock: 8, rating: 4.5, numReviews: 9, images: ["https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80"]},
    {name: "Patio Umbrella", description: "Large outdoor umbrella with UV protection.", price: 89.99, originalPrice: 179.99, discount: 50, category: "Outdoor", isNew: true, sku: "PU001", stock: 20, rating: 4, numReviews: 5, images: ["https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=600&q=80"]},
    {name: "Outdoor Storage Box", description: "Durable storage box for outdoor cushions and accessories.", price: 129.99, originalPrice: 259.99, discount: 50, category: "Outdoor", isNew: true, sku: "OSB001", stock: 10, rating: 5, numReviews: 10, images: ["https://images.unsplash.com/photo-1505693314120-0d443867891c?w=600&q=80"]},
     

  
  ];
  await Product.insertMany(productItems);
  console.log('✅ Products seeded');

  // Blogs with Unsplash images
  await Blog.insertMany([
    {
      title: '7 ways to decor your home like a professional',
      excerpt: 'Transform your space with expert interior design tips.',
      content: 'Professional interior designers share their top secrets for creating beautiful spaces without breaking the bank...',
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
      authorName: 'VisioCreate Team', author: admin._id, isFeatured: true,
    },
    {
      title: 'Inside a beautiful kitchen organization',
      excerpt: 'A perfectly organized kitchen transforms your cooking.',
      content: 'Discover the best techniques for maximizing kitchen storage and keeping everything within easy reach...',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
      authorName: 'VisioCreate Team', author: admin._id, isFeatured: true,
    },
    {
      title: 'Decor your bedroom for your children',
      excerpt: 'Create a magical and functional bedroom kids will love.',
      content: 'Balancing fun and functionality in a child\'s bedroom requires creative planning...',
      image: 'https://images.unsplash.com/photo-1505693314120-0d443867891c?w=800&q=80',
      authorName: 'VisioCreate Team', author: admin._id,
    },
    {
      title: 'Modern home is beautiful and kid-friendly',
      excerpt: 'This stunning modern home proves style and practicality coexist.',
      content: 'When designing a family home, the challenge is maintaining sophisticated aesthetics while keeping everything practical...',
      image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=80',
      authorName: 'VisioCreate Team', author: admin._id,
    },
    {
      title: 'Small space big style: studio apartment ideas',
      excerpt: 'Make the most of every square foot.',
      content: 'Living in a small space does not mean compromising on style...',
      image: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=800&q=80',
      authorName: 'VisioCreate Team', author: admin._id,
    },
    {
      title: 'The art of mixing textures in home decor',
      excerpt: 'Learn how to layer textures for a rich interior.',
      content: 'Texture is the secret weapon of interior designers...',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
      authorName: 'VisioCreate Team', author: admin._id,
    },
  ]);
  console.log('✅ Blogs seeded');
   //orders
 

  console.log('\n🎉 Seed complete!');
  console.log('admin@visiocreate.com / admin123');
  console.log('sofia@example.com / user123');
  process.exit(0);
};

seed().catch(err => { console.error(err.message); process.exit(1); });
