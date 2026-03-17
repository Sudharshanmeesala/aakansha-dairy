const mongoose = require('mongoose');

const settingSchema = new mongoose.Schema({
  storeName: {
    type: String,
    default: 'Aakansha Dairy'
  },
  storeEmail: {
    type: String,
    default: 'admin@aakanshadairy.com'
  },
  storePhone: {
    type: String,
    default: '+91 98765 43210'
  },
  address: {
    street: { type: String, default: '123 Dairy Farm Road' },
    city: { type: String, default: 'Green Pastures' },
    state: { type: String, default: 'India' },
    pincode: { type: String, default: '500001' }
  },
  deliveryHours: {
    start: { type: String, default: '06:00' },
    end: { type: String, default: '22:00' }
  },
  deliverySlots: [{
    type: String,
    default: ['Morning (6-8 AM)', 'Late Morning (8-10 AM)', 'Afternoon (4-6 PM)']
  }],
  maxDeliveryDays: {
    type: Number,
    default: 7
  },
  freeDeliveryThreshold: {
    type: Number,
    default: 500
  },
  deliveryCharge: {
    type: Number,
    default: 0
  },
  notifications: {
    email: { type: Boolean, default: true },
    sms: { type: Boolean, default: true },
    orderUpdates: { type: Boolean, default: true },
    promotions: { type: Boolean, default: false }
  },
  updatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Ensure only one settings document exists
settingSchema.statics.getSettings = async function() {
  let settings = await this.findOne();
  if (!settings) {
    settings = await this.create({});
  }
  return settings;
};

module.exports = mongoose.model('Setting', settingSchema);