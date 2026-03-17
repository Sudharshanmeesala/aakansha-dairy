const express = require('express');
const router = express.Router();

// Sample orders data
let orders = [
  {
    _id: 'ORD1700000000001',
    user: { 
      _id: '1', 
      name: 'Test User', 
      mobileNumber: '6304236175' 
    },
    products: [
      { 
        product: { _id: '1', name: 'Fresh Cow Milk' }, 
        quantity: 2, 
        price: 60 
      },
      { 
        product: { _id: '2', name: 'Desi Ghee' }, 
        quantity: 1, 
        price: 600 
      }
    ],
    totalAmount: 720,
    deliveryAddress: {
      street: '123 Main Street',
      city: 'Hyderabad',
      state: 'Telangana',
      pincode: '500001'
    },
    deliveryDate: new Date('2024-03-18'),
    deliverySlot: 'Morning (6-8 AM)',
    paymentMethod: 'Cash',
    paymentStatus: 'Pending',
    orderStatus: 'Pending',
    createdAt: new Date('2024-03-17')
  },
  {
    _id: 'ORD1700000000002',
    user: { 
      _id: '2', 
      name: 'John Doe', 
      mobileNumber: '9876543210' 
    },
    products: [
      { 
        product: { _id: '3', name: 'Fresh Curd' }, 
        quantity: 3, 
        price: 40 
      }
    ],
    totalAmount: 120,
    deliveryAddress: {
      street: '456 Oak Avenue',
      city: 'Hyderabad',
      state: 'Telangana',
      pincode: '500002'
    },
    deliveryDate: new Date('2024-03-17'),
    deliverySlot: 'Late Morning (8-10 AM)',
    paymentMethod: 'Online',
    paymentStatus: 'Completed',
    orderStatus: 'Delivered',
    createdAt: new Date('2024-03-16')
  }
];

// GET all orders (admin)
router.get('/all', (req, res) => {
  console.log('📋 All orders fetched');
  res.json(orders);
});

// GET user orders
router.get('/my-orders', (req, res) => {
  // For demo, return all orders (in real app, filter by user)
  console.log('👤 User orders fetched');
  res.json(orders);
});

// GET order statistics
router.get('/stats', (req, res) => {
  const totalOrders = orders.length;
  const pendingOrders = orders.filter(o => 
    ['Pending', 'Confirmed', 'Processing'].includes(o.orderStatus)
  ).length;
  const deliveredOrders = orders.filter(o => o.orderStatus === 'Delivered').length;
  const cancelledOrders = orders.filter(o => o.orderStatus === 'Cancelled').length;
  
  const totalRevenue = orders
    .filter(o => o.orderStatus === 'Delivered')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayOrders = orders.filter(o => 
    new Date(o.createdAt) >= today
  ).length;

  res.json({
    totalOrders,
    pendingOrders,
    deliveredOrders,
    cancelledOrders,
    totalRevenue,
    todayOrders
  });
});

// POST create new order
router.post('/', (req, res) => {
  const newOrder = {
    _id: 'ORD' + Date.now(),
    ...req.body,
    createdAt: new Date(),
    orderStatus: 'Pending',
    paymentStatus: 'Pending'
  };
  orders.push(newOrder);
  res.status(201).json(newOrder);
});

// PUT update order status
router.put('/:orderId/status', (req, res) => {
  const { status } = req.body;
  const order = orders.find(o => o._id === req.params.orderId);
  if (order) {
    order.orderStatus = status;
    res.json(order);
  } else {
    res.status(404).json({ message: 'Order not found' });
  }
});

// PUT cancel order
router.put('/:orderId/cancel', (req, res) => {
  const order = orders.find(o => o._id === req.params.orderId);
  if (order) {
    if (['Pending', 'Confirmed'].includes(order.orderStatus)) {
      order.orderStatus = 'Cancelled';
      res.json(order);
    } else {
      res.status(400).json({ message: 'Order cannot be cancelled' });
    }
  } else {
    res.status(404).json({ message: 'Order not found' });
  }
});

module.exports = router;