const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// CORS configuration - allow all local development ports
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:3002'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Root route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Aakansha Dairy API',
    version: '1.0.0',
    status: 'running',
    endpoints: {
      test: '/api/test',
      auth: '/api/auth',
      products: '/api/products',
      orders: '/api/orders',
      users: '/api/users',
      settings: '/api/settings'
    }
  });
});

// Test route
app.get('/api/test', (req, res) => {
  res.json({ 
    success: true, 
    message: 'Backend API is working!',
    timestamp: new Date().toISOString()
  });
});

// Import routes with error handling
try {
  app.use('/api/auth', require('./routes/auth'));
  console.log('✅ Auth routes loaded');
} catch (error) {
  console.log('❌ Auth routes failed:', error.message);
}

try {
  app.use('/api/products', require('./routes/products'));
  console.log('✅ Products routes loaded');
} catch (error) {
  console.log('❌ Products routes failed:', error.message);
}

try {
  app.use('/api/orders', require('./routes/orders'));
  console.log('✅ Orders routes loaded');
} catch (error) {
  console.log('❌ Orders routes failed:', error.message);
}

try {
  app.use('/api/users', require('./routes/users'));
  console.log('✅ Users routes loaded');
} catch (error) {
  console.log('❌ Users routes failed:', error.message);
}

try {
  app.use('/api/settings', require('./routes/settings'));
  console.log('✅ Settings routes loaded');
} catch (error) {
  console.log('❌ Settings routes failed:', error.message);
}

// MongoDB Connection with better error handling
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/aakansha_dairy';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.log('⚠️ MongoDB connection warning:', err.message));

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    success: false,
    message: 'Route not found',
    requestedUrl: req.originalUrl
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('❌ Server error:', err.stack);
  res.status(500).json({ 
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`\n🚀 ==================================`);
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`📍 Test API: http://localhost:${PORT}/api/test`);
  console.log(`📍 Products: http://localhost:${PORT}/api/products`);
  console.log(`📍 Orders: http://localhost:${PORT}/api/orders/all`);
  console.log(`📍 Users: http://localhost:${PORT}/api/users`);
  console.log(`📍 Settings: http://localhost:${PORT}/api/settings`);
  console.log(`=====================================\n`);
});