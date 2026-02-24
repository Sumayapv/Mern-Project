const express = require('express');
const Cart = require('../models/cart-schema');
const checkToken = require('../middleware/check-token');
const Product = require('../models/product-schema');
const router = express.Router();

router.get('/cart', checkToken, async (req, res) => {
  const dbResponse = await Cart.findOne({ user: req.user.id }).populate(
    'items.product'
  );
  return res.status(200).json(dbResponse || { user: req.user.id, items: [] });
});
router.post('/cart', checkToken, async (req, res) => {
  console.log('POST /cart hit, user:', req.user?.id);
  try {
    const { productId, qty = 1 } = req.body;
    console.log(' Incoming data:', req.body);
    console.log(' User from token:', req.user);
    const product = await Product.findById(productId);
    let cart = await Cart.findOne({ user: req.user.id });
    if (!cart) cart = await Cart.create({ user: req.user.id, items: [] });
    const itemIndex = cart.items.findIndex(
      item => item.product.toString() == productId
    );
    if (itemIndex > -1) {
      cart.items[itemIndex].qty += qty;
    } else {
      cart.items.push({ product: productId, qty });
    }
    await cart.save();
    const populatedCart = await cart.populate('items.product');
    return res.status(200).json(populatedCart);
  } catch (e) {
    console.log('cart error', e.message);
    return res.status(500).json({ message: 'something went wrong' });
  }
});
module.exports = router;
