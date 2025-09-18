const mongoose = require('mongoose');

const ServiceSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  category: { type: String },
  description: { type: String },
  price_from: { type: Number, default: 0 },
  duration_range: { type: String },
  gallery: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Service', ServiceSchema);
