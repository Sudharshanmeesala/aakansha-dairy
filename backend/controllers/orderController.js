const Order = require('../models/Order');
const Product = require('../models/Product');

const orderController = {
  // Create new order
  createOrder: async (req, res) => {
    try {
      console.log('Creating order with data:', req.body);
      console.log('User from token:', req.user);

      const { products, deliveryAddress, deliveryDate, deliverySlot, paymentMethod } = req.body;
      const userId = req.user.userId;

      // Validate required fields
      if (!products || !Array.isArray(products) || products.length === 0) {
        return res.status(400).json({ 
          success: false, 
          message: 'Products are required and must be a non-empty array' 
        });
      }

      if (!deliveryAddress || !deliveryAddress.street || !deliveryAddress.city || !deliveryAddress.state || !deliveryAddress.pincode) {
        return res.status(400).json({ 
          success: false, 
          message: 'Complete delivery address is required' 
        });
      }

      if (!deliveryDate) {
        return res.status(400).json({ 
          success: false, 
          message: 'Delivery date is required' 
        });
      }

      if (!paymentMethod || !['Cash', 'Online'].includes(paymentMethod)) {
        return res.status(400).json({ 
          success: false, 
          message: 'Valid payment method is required' 
        });
      }

      // Calculate total and verify stock
      let totalAmount = 0;
      const orderProducts = [];

      for (const item of products) {
        const product = await Product.findById(item.product);
        
        if (!product) {
          return res.status(404).json({ 
            success: false, 
            message: `Product with ID ${item.product} not found` 
          });
        }

        if (product.stock < item.quantity) {
          return res.status(400).json({ 
            success: false, 
            message: `Insufficient stock for ${product.name}. Available: ${product.stock}` 
          });
        }

        const itemTotal = product.price * item.quantity;
        totalAmount += itemTotal;

        orderProducts.push({
          product: product._id,
          quantity: item.quantity,
          price: product.price
        });

        // Update stock
        await Product.findByIdAndUpdate(product._id, {
          $inc: { stock: -item.quantity }
        });
      }

      // Create order
      const order = new Order({
        user: userId,
        products: orderProducts,
        totalAmount,
        deliveryAddress,
        deliveryDate: new Date(deliveryDate),
        deliverySlot,
        paymentMethod,
        paymentStatus: paymentMethod === 'Cash' ? 'Pending' : 'Pending',
        orderStatus: 'Pending',
        createdAt: new Date()
      });

      await order.save();
      await order.populate('products.product');

      console.log('Order created successfully:', order._id);

      res.status(201).json({
        success: true,
        message: 'Order placed successfully',
        order
      });

    } catch (error) {
      console.error('Error creating order:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to create order. Please try again.',
        error: error.message 
      });
    }
  },

  // Get user orders
  getUserOrders: async (req, res) => {
    try {
      const userId = req.user.userId;
      console.log('Fetching orders for user:', userId);
      
      const orders = await Order.find({ user: userId })
        .populate('products.product')
        .sort({ createdAt: -1 });

      console.log(`Found ${orders.length} orders for user`);

      res.status(200).json({
        success: true,
        orders
      });
    } catch (error) {
      console.error('Error fetching user orders:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to fetch orders',
        error: error.message 
      });
    }
  },

  // Get all orders (admin only)
  getAllOrders: async (req, res) => {
    try {
      console.log('Admin fetching all orders...');
      
      const orders = await Order.find()
        .populate('user', 'mobileNumber name email')
        .populate('products.product')
        .sort({ createdAt: -1 });

      console.log(`Found ${orders.length} total orders`);

      res.status(200).json({
        success: true,
        count: orders.length,
        orders
      });
    } catch (error) {
      console.error('Error fetching all orders:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to fetch orders',
        error: error.message 
      });
    }
  },

  // Get order by ID
  getOrderById: async (req, res) => {
    try {
      const order = await Order.findById(req.params.id)
        .populate('user', 'mobileNumber name address')
        .populate('products.product');

      if (!order) {
        return res.status(404).json({ 
          success: false, 
          message: 'Order not found' 
        });
      }

      // Check if user owns this order or is admin
      if (order.user._id.toString() !== req.user.userId && req.user.role !== 'admin') {
        return res.status(403).json({ 
          success: false, 
          message: 'Access denied' 
        });
      }

      res.status(200).json({
        success: true,
        order
      });
    } catch (error) {
      console.error('Error fetching order:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to fetch order',
        error: error.message 
      });
    }
  },

  // Update order status (admin only)
  updateOrderStatus: async (req, res) => {
    try {
      const { status } = req.body;
      const validStatuses = ['Pending', 'Confirmed', 'Processing', 'Out for Delivery', 'Delivered', 'Cancelled'];

      if (!validStatuses.includes(status)) {
        return res.status(400).json({ 
          success: false, 
          message: 'Invalid order status' 
        });
      }

      console.log(`Updating order ${req.params.id} status to: ${status}`);

      const order = await Order.findByIdAndUpdate(
        req.params.id,
        { 
          orderStatus: status,
          ...(status === 'Delivered' ? { paymentStatus: 'Completed' } : {})
        },
        { new: true }
      ).populate('products.product');
      
      if (!order) {
        return res.status(404).json({ 
          success: false, 
          message: 'Order not found' 
        });
      }

      console.log('Order status updated:', order._id);

      res.status(200).json({
        success: true,
        message: 'Order status updated',
        order
      });
    } catch (error) {
      console.error('Error updating order status:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to update order status',
        error: error.message 
      });
    }
  },

  // Cancel order (user)
  cancelOrder: async (req, res) => {
    try {
      const order = await Order.findOne({
        _id: req.params.id,
        user: req.user.userId
      });

      if (!order) {
        return res.status(404).json({ 
          success: false, 
          message: 'Order not found' 
        });
      }

      if (!['Pending', 'Confirmed'].includes(order.orderStatus)) {
        return res.status(400).json({ 
          success: false, 
          message: 'Order cannot be cancelled at this stage' 
        });
      }

      order.orderStatus = 'Cancelled';
      await order.save();

      // Restore stock
      for (const item of order.products) {
        await Product.findByIdAndUpdate(item.product, {
          $inc: { stock: item.quantity }
        });
      }

      res.status(200).json({
        success: true,
        message: 'Order cancelled successfully',
        order
      });
    } catch (error) {
      console.error('Error cancelling order:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to cancel order',
        error: error.message 
      });
    }
  },

  // Get order statistics (admin only)
  getOrderStats: async (req, res) => {
    try {
      const totalOrders = await Order.countDocuments();
      const pendingOrders = await Order.countDocuments({ 
        orderStatus: { $in: ['Pending', 'Confirmed', 'Processing'] }
      });
      const deliveredOrders = await Order.countDocuments({ orderStatus: 'Delivered' });
      const cancelledOrders = await Order.countDocuments({ orderStatus: 'Cancelled' });
      
      const revenueResult = await Order.aggregate([
        { $match: { orderStatus: 'Delivered' } },
        { $group: { _id: null, total: { $sum: '$totalAmount' } } }
      ]);

      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const todayOrders = await Order.countDocuments({
        createdAt: { $gte: today }
      });

      res.status(200).json({
        success: true,
        stats: {
          totalOrders,
          pendingOrders,
          deliveredOrders,
          cancelledOrders,
          totalRevenue: revenueResult[0]?.total || 0,
          todayOrders
        }
      });
    } catch (error) {
      console.error('Error fetching order stats:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to fetch order statistics',
        error: error.message 
      });
    }
  }
};

module.exports = orderController;