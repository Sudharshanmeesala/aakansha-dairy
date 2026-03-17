const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['Milk', 'Ghee', 'Curd', 'Paneer', 'Butter'],
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  unit: {
    type: String,
    enum: ['Liter', 'Kg', '500ml', '250gm'],
    required: true
  },
  description: String,
  image: String,
  stock: {
    type: Number,
    default: 0
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Product', productSchema);
