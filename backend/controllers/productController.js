const Product = require('../models/Product');

const productController = {
  // Get all products
  getAllProducts: async (req, res) => {
    try {
      console.log('Fetching all products...');
      const products = await Product.find({ isAvailable: true }).sort({ createdAt: -1 });
      console.log(`Found ${products.length} products`);
      
      res.status(200).json({
        success: true,
        count: products.length,
        products
      });
    } catch (error) {
      console.error('Error fetching products:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to fetch products',
        error: error.message 
      });
    }
  },

  // Get product by ID
  getProductById: async (req, res) => {
    try {
      const product = await Product.findById(req.params.id);
      
      if (!product) {
        return res.status(404).json({ 
          success: false, 
          message: 'Product not found' 
        });
      }

      res.status(200).json({
        success: true,
        product
      });
    } catch (error) {
      console.error('Error fetching product:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to fetch product',
        error: error.message 
      });
    }
  },

  // Create product (admin only)
  createProduct: async (req, res) => {
    try {
      console.log('Creating product with data:', req.body);
      
      const { name, category, price, unit, description, stock, isAvailable } = req.body;

      // Validate required fields
      if (!name || !category || !price || !unit || stock === undefined) {
        return res.status(400).json({ 
          success: false, 
          message: 'Please provide all required fields: name, category, price, unit, stock' 
        });
      }

      const product = new Product({
        name,
        category,
        price: Number(price),
        unit,
        description: description || '',
        stock: Number(stock),
        isAvailable: isAvailable !== undefined ? isAvailable : true
      });

      await product.save();
      console.log('Product created:', product);

      res.status(201).json({
        success: true,
        message: 'Product created successfully',
        product
      });
    } catch (error) {
      console.error('Error creating product:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to create product',
        error: error.message 
      });
    }
  },

  // Update product (admin only)
  updateProduct: async (req, res) => {
    try {
      console.log('Updating product:', req.params.id);
      console.log('Update data:', req.body);

      const product = await Product.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
      );

      if (!product) {
        return res.status(404).json({ 
          success: false, 
          message: 'Product not found' 
        });
      }

      console.log('Product updated:', product);

      res.status(200).json({
        success: true,
        message: 'Product updated successfully',
        product
      });
    } catch (error) {
      console.error('Error updating product:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to update product',
        error: error.message 
      });
    }
  },

  // Delete product (admin only)
  deleteProduct: async (req, res) => {
    try {
      console.log('Deleting product:', req.params.id);

      const product = await Product.findByIdAndDelete(req.params.id);

      if (!product) {
        return res.status(404).json({ 
          success: false, 
          message: 'Product not found' 
        });
      }

      console.log('Product deleted:', product);

      res.status(200).json({ 
        success: true, 
        message: 'Product deleted successfully' 
      });
    } catch (error) {
      console.error('Error deleting product:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to delete product',
        error: error.message 
      });
    }
  },

  // Update product stock
  updateStock: async (req, res) => {
    try {
      const { stock } = req.body;
      
      const product = await Product.findByIdAndUpdate(
        req.params.id,
        { stock },
        { new: true }
      );

      if (!product) {
        return res.status(404).json({ 
          success: false, 
          message: 'Product not found' 
        });
      }

      res.status(200).json({
        success: true,
        message: 'Stock updated successfully',
        product
      });
    } catch (error) {
      console.error('Error updating stock:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to update stock',
        error: error.message 
      });
    }
  }
};

module.exports = productController;