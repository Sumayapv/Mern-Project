const mongoose = require('mongoose');

const ProductSchema = mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  brand: { type: String, required: true },
  image: { type: [String], required: true },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'category',
    required: true,
  },
  stock: { type: String, required: true },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
});
ProductSchema.index({ title: 'text', description: 'text' });

const Product = mongoose.model('product', ProductSchema);
module.exports = Product;
