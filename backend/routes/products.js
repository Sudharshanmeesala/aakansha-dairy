const express = require('express');
const router = express.Router();

// Sample products data with all required fields
let products = [
  {
    _id: '1',
    name: 'Fresh Cow Milk',
    category: 'Milk',
    price: 60,
    unit: 'Liter',
    description: 'Fresh farm milk daily - Pure and unprocessed. Our cows are grass-fed and treated with care.',
    image: '/images/milk-product.jpg',
    stock: 100,
    isAvailable: true,
    createdAt: new Date('2024-01-01')
  },
  {
    _id: '2',
    name: 'Desi Ghee',
    category: 'Ghee',
    price: 600,
    unit: 'Kg',
    description: 'Pure desi ghee made with traditional methods. Slow-churned and clarified over low flame.',
    image: '/images/ghee-product.jpg',
    stock: 50,
    isAvailable: true,
    createdAt: new Date('2024-01-01')
  },
  {
    _id: '3',
    name: 'Fresh Curd',
    category: 'Curd',
    price: 40,
    unit: '500ml',
    description: 'Fresh and creamy curd made from pure milk. Contains live probiotics for good gut health.',
    image: '/images/curd-product.jpg',
    stock: 75,
    isAvailable: true,
    createdAt: new Date('2024-01-01')
  },
  {
    _id: '4',
    name: 'Paneer',
    category: 'Paneer',
    price: 200,
    unit: 'Kg',
    description: 'Fresh soft paneer, perfect for curries and snacks. Made from pure cow milk.',
    image: '/images/paneer-product.jpg',
    stock: 30,
    isAvailable: true,
    createdAt: new Date('2024-01-01')
  },
  {
    _id: '5',
    name: 'Butter',
    category: 'Butter',
    price: 50,
    unit: '250gm',
    description: 'Fresh creamy butter, made from cultured cream. Perfect for spreading and cooking.',
    image: '/images/butter-product.jpg',
    stock: 80,
    isAvailable: true,
    createdAt: new Date('2024-01-01')
  }
];

// ============================================
// USER ENDPOINTS (Filtered for customers)
// ============================================

// GET all available products - for user panel
router.get('/', (req, res) => {
  console.log('📦 User Products API called at:', new Date().toISOString());
  
  // Filter only available products for users
  const availableProducts = products.filter(p => p.isAvailable === true);
  
  console.log(`📦 Returning ${availableProducts.length} available products for users`);
  
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-cache');
  
  res.status(200).json(availableProducts);
});

// ============================================
// ADMIN ENDPOINTS (All products, including unavailable)
// ============================================

// GET all products (including unavailable) - for admin panel
router.get('/admin/all', (req, res) => {
  console.log('📦 Admin Products API called at:', new Date().toISOString());
  console.log(`📦 Returning all ${products.length} products for admin`);
  
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-cache');
  
  // Return ALL products for admin, no filtering
  res.status(200).json(products);
});

// GET product statistics
router.get('/admin/stats', (req, res) => {
  console.log('📊 Admin Product Stats API called');
  
  const totalProducts = products.length;
  const availableProducts = products.filter(p => p.isAvailable).length;
  const unavailableProducts = products.filter(p => !p.isAvailable).length;
  const totalValue = products.reduce((sum, p) => sum + (p.price * p.stock), 0);
  const lowStock = products.filter(p => p.stock > 0 && p.stock < 10).length;
  const outOfStock = products.filter(p => p.stock === 0).length;

  res.json({
    success: true,
    data: {
      totalProducts,
      availableProducts,
      unavailableProducts,
      totalValue,
      lowStock,
      outOfStock
    }
  });
});

// ============================================
// COMMON ENDPOINTS (Work for both admin and user)
// ============================================

// GET product by ID
router.get('/:id', (req, res) => {
  console.log(`🔍 Product details requested for ID: ${req.params.id}`);
  
  const product = products.find(p => p._id === req.params.id);
  
  if (product) {
    res.status(200).json(product);
  } else {
    res.status(404).json({ 
      success: false,
      message: 'Product not found' 
    });
  }
});

// POST create new product (admin only)
router.post('/', (req, res) => {
  console.log('➕ Creating new product:', req.body);
  
  // Generate new ID
  const newId = (Math.max(...products.map(p => parseInt(p._id)), 0) + 1).toString();
  
  const newProduct = {
    _id: newId,
    name: req.body.name || 'New Product',
    category: req.body.category || 'Milk',
    price: req.body.price || 0,
    unit: req.body.unit || 'Liter',
    description: req.body.description || '',
    image: req.body.image || '/images/product-placeholder.jpg',
    stock: req.body.stock || 0,
    isAvailable: req.body.isAvailable !== undefined ? req.body.isAvailable : true,
    createdAt: new Date()
  };
  
  products.push(newProduct);
  
  res.status(201).json({
    success: true,
    message: 'Product created successfully',
    product: newProduct
  });
});

// PUT update product (admin only)
router.put('/:id', (req, res) => {
  console.log(`✏️ Updating product ID: ${req.params.id}`);
  
  const index = products.findIndex(p => p._id === req.params.id);
  
  if (index !== -1) {
    // Update only provided fields
    products[index] = { 
      ...products[index], 
      ...req.body,
      // Don't allow _id to be updated
      _id: products[index]._id
    };
    
    res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      product: products[index]
    });
  } else {
    res.status(404).json({ 
      success: false,
      message: 'Product not found' 
    });
  }
});

// DELETE product (admin only)
router.delete('/:id', (req, res) => {
  console.log(`🗑️ Deleting product ID: ${req.params.id}`);
  
  const index = products.findIndex(p => p._id === req.params.id);
  
  if (index !== -1) {
    const deletedProduct = products[index];
    products.splice(index, 1);
    
    res.status(200).json({
      success: true,
      message: 'Product deleted successfully',
      product: deletedProduct
    });
  } else {
    res.status(404).json({ 
      success: false,
      message: 'Product not found' 
    });
  }
});

// PATCH update product availability (quick toggle)
router.patch('/:id/toggle-availability', (req, res) => {
  console.log(`🔄 Toggling availability for product ID: ${req.params.id}`);
  
  const index = products.findIndex(p => p._id === req.params.id);
  
  if (index !== -1) {
    products[index].isAvailable = !products[index].isAvailable;
    
    res.status(200).json({
      success: true,
      message: `Product ${products[index].isAvailable ? 'activated' : 'deactivated'} successfully`,
      product: products[index]
    });
  } else {
    res.status(404).json({ 
      success: false,
      message: 'Product not found' 
    });
  }
});

module.exports = router;