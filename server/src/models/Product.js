const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  category: { type: String },
  description: { type: String },
  price: { type: Number, required: true },
  currency: { type: String, default: 'AED' },
  images: [{ type: String }],
  attributes: { type: mongoose.Schema.Types.Mixed },
  stock: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Product', ProductSchema);
