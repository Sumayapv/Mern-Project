const express = require('express');
const Product = require('../models/product-schema');
const checkToken = require('../middleware/check-token');

const router = express.Router();

router.post('/product', checkToken, async (req, res) => {
  try {
    const { body } = req;
    const dbResponse = await Product.create({ ...body, user: req.user.id });
    return res.status(201).json({ message: 'Product added successfully' });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});
router.get('/my-products', checkToken, async (req, res) => {
  try {
    const dbResponse = await Product.find({ user: req.user.id }).populate(
      'category'
    );
    return res.status(200).json(dbResponse);
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});
router.get('/product', async (req, res) => {
  try {
    const {
      minPrice,
      maxPrice,
      brand,
      ['brand[]']: brandArray,
      search,
    } = req.query;
    let filter = {};
    if (!brand && brandArray) {
      brand = brandArray;
    }
    if (minPrice || maxPrice) {
      filter.price = {};

      if (minPrice) filter.price.$gte = Number(minPrice);

      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    if (brand) {
      if (Array.isArray(brand)) {
        filter.brand = { $in: brand };
      } else {
        filter.brand = brand;
      }
    }
    if (search) {
      filter.$text = { $search: search };
    }
    const dbResponse = await Product.find(filter).populate('category');

    return res.status(200).json(dbResponse);
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});
router.get('/products/category/:id', async (req, res) => {
  try {
    const { id } = req.params;
    let {
      minPrice,
      maxPrice,
      brand,
      ['brand[]']: brandArray,
      search,
    } = req.query;
    let filter = { category: id };
    if (!brand && brandArray) {
      brand = brandArray;
    }
    if (minPrice || maxPrice) {
      filter.price = {};

      if (minPrice) filter.price.$gte = Number(minPrice);

      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    if (brand) {
      if (Array.isArray(brand)) {
        filter.brand = { $in: brand };
      } else {
        filter.brand = brand;
      }
    }
    if (search) {
      filter.$text = { $search: search };
    }
    const dbResponse = await Product.find(filter).populate('category');
    console.log('Applied Filter:', filter);
    console.log('Query Params:', req.query);
    return res.status(200).json(dbResponse);
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});
router.get('/products/details/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const dbResponse = await Product.findById(id).populate('category');
    return res.status(200).json(dbResponse);
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});
router.patch('/product/:id', checkToken, async (req, res) => {
  try {
    const { id } = req.params;

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }

    return res
      .status(200)
      .json({
        message: 'Product updated successfully',
        product: updatedProduct,
      });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});
router.delete('/product/:id', checkToken, async (req, res) => {
  try {
    const { id } = req.params;

    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }

    return res.status(200).json({ message: 'Product deleted successfully' });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});
module.exports = router;
