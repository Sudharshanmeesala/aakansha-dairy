const express = require('express');
const router = express.Router();

// Default settings
let settings = {
  storeName: 'Aakansha Dairy',
  storeEmail: 'admin@aakanshadairy.com',
  storePhone: '+91 98765 43210',
  address: {
    street: '123 Dairy Farm Road',
    city: 'Green Pastures',
    state: 'India',
    pincode: '500001'
  },
  deliveryHours: {
    start: '06:00',
    end: '22:00'
  },
  deliverySlots: [
    'Morning (6-8 AM)',
    'Late Morning (8-10 AM)',
    'Afternoon (4-6 PM)'
  ],
  maxDeliveryDays: 7,
  freeDeliveryThreshold: 500,
  deliveryCharge: 0,
  taxRate: 5,
  currency: 'INR',
  notifications: {
    email: true,
    sms: true,
    orderUpdates: true,
    promotions: false
  },
  businessHours: {
    monday: { open: '06:00', close: '22:00', closed: false },
    tuesday: { open: '06:00', close: '22:00', closed: false },
    wednesday: { open: '06:00', close: '22:00', closed: false },
    thursday: { open: '06:00', close: '22:00', closed: false },
    friday: { open: '06:00', close: '22:00', closed: false },
    saturday: { open: '06:00', close: '22:00', closed: false },
    sunday: { open: '07:00', close: '14:00', closed: false }
  },
  paymentMethods: ['Cash', 'Online'],
  updatedAt: new Date()
};

// ============================================
// SETTINGS ENDPOINTS
// ============================================

// GET settings
router.get('/', (req, res) => {
  try {
    console.log('⚙️ GET /settings - Fetching settings');
    console.log('✅ Settings fetched successfully');
    
    res.status(200).json({
      success: true,
      settings,
      message: 'Settings fetched successfully'
    });
  } catch (error) {
    console.error('❌ Error fetching settings:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching settings',
      error: error.message
    });
  }
});

// PUT update settings
router.put('/', (req, res) => {
  try {
    console.log('✏️ PUT /settings - Updating settings');
    console.log('Request body:', req.body);
    
    // Update settings with new values
    settings = {
      ...settings,
      ...req.body,
      updatedAt: new Date()
    };
    
    console.log('✅ Settings updated successfully');
    
    res.status(200).json({
      success: true,
      settings,
      message: 'Settings updated successfully'
    });
  } catch (error) {
    console.error('❌ Error updating settings:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating settings',
      error: error.message
    });
  }
});

// PATCH update specific setting
router.patch('/', (req, res) => {
  try {
    console.log('🔧 PATCH /settings - Updating specific settings');
    
    // Only update provided fields
    Object.keys(req.body).forEach(key => {
      if (typeof req.body[key] === 'object' && req.body[key] !== null && !Array.isArray(req.body[key])) {
        // Handle nested objects
        settings[key] = {
          ...settings[key],
          ...req.body[key]
        };
      } else {
        settings[key] = req.body[key];
      }
    });
    
    settings.updatedAt = new Date();
    
    console.log('✅ Settings patched successfully');
    
    res.status(200).json({
      success: true,
      settings,
      message: 'Settings updated successfully'
    });
  } catch (error) {
    console.error('❌ Error patching settings:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating settings',
      error: error.message
    });
  }
});

// POST reset to default settings
router.post('/reset', (req, res) => {
  try {
    console.log('🔄 POST /settings/reset - Resetting to default settings');
    
    // Reset to default settings
    settings = {
      storeName: 'Aakansha Dairy',
      storeEmail: 'admin@aakanshadairy.com',
      storePhone: '+91 98765 43210',
      address: {
        street: '123 Dairy Farm Road',
        city: 'Green Pastures',
        state: 'India',
        pincode: '500001'
      },
      deliveryHours: {
        start: '06:00',
        end: '22:00'
      },
      deliverySlots: [
        'Morning (6-8 AM)',
        'Late Morning (8-10 AM)',
        'Afternoon (4-6 PM)'
      ],
      maxDeliveryDays: 7,
      freeDeliveryThreshold: 500,
      deliveryCharge: 0,
      taxRate: 5,
      currency: 'INR',
      notifications: {
        email: true,
        sms: true,
        orderUpdates: true,
        promotions: false
      },
      businessHours: {
        monday: { open: '06:00', close: '22:00', closed: false },
        tuesday: { open: '06:00', close: '22:00', closed: false },
        wednesday: { open: '06:00', close: '22:00', closed: false },
        thursday: { open: '06:00', close: '22:00', closed: false },
        friday: { open: '06:00', close: '22:00', closed: false },
        saturday: { open: '06:00', close: '22:00', closed: false },
        sunday: { open: '07:00', close: '14:00', closed: false }
      },
      paymentMethods: ['Cash', 'Online'],
      updatedAt: new Date()
    };
    
    console.log('✅ Settings reset to default');
    
    res.status(200).json({
      success: true,
      settings,
      message: 'Settings reset to default successfully'
    });
  } catch (error) {
    console.error('❌ Error resetting settings:', error);
    res.status(500).json({
      success: false,
      message: 'Error resetting settings',
      error: error.message
    });
  }
});

// GET business hours
router.get('/business-hours', (req, res) => {
  try {
    console.log('⏰ GET /settings/business-hours - Fetching business hours');
    
    res.status(200).json({
      success: true,
      businessHours: settings.businessHours,
      deliveryHours: settings.deliveryHours,
      deliverySlots: settings.deliverySlots
    });
  } catch (error) {
    console.error('❌ Error fetching business hours:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching business hours',
      error: error.message
    });
  }
});

// GET payment methods
router.get('/payment-methods', (req, res) => {
  try {
    console.log('💳 GET /settings/payment-methods - Fetching payment methods');
    
    res.status(200).json({
      success: true,
      paymentMethods: settings.paymentMethods
    });
  } catch (error) {
    console.error('❌ Error fetching payment methods:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching payment methods',
      error: error.message
    });
  }
});

module.exports = router;