const mongoose = require('mongoose');

const CategorySchema = mongoose.Schema({
  name: { type: String },
  image: { type: String },
});

const Category = mongoose.model('category', CategorySchema);
module.exports = Category;
